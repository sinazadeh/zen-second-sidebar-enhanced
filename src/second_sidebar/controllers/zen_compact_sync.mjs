import { SidebarEvents, listenEvent } from "./events.mjs";

import { Logger } from "../utils/logger.mjs";
import { PreferencesWrapper } from "../wrappers/preferences.mjs";
import { SidebarControllers } from "../sidebar_controllers.mjs";
import { SidebarElements } from "../sidebar_elements.mjs";
import { requireBrowserContainerElement } from "../utils/browser_layout.mjs";
import { safeCall } from "../utils/errors.mjs";

// What makes Zen show its compact-mode sidebar (its own CSS lists the same
// ones, see compact-mode/sidebar.inc.css).
const ZEN_SIDEBAR_SHOWN_SELECTOR = [
  "[zen-has-hover]",
  "[zen-user-show]",
  "[zen-has-empty-tab]",
  "[flash-popup]",
  "[has-popup-menu]",
  "[movingtab]",
  "[zen-compact-mode-active]",
].join(",");
const ROOT_ATTRIBUTES = [
  "zen-compact-mode",
  "zen-right-side",
  "zen-renaming-tab",
  "zen-single-toolbar",
];
const TOOLBOX_ATTRIBUTES = [
  "zen-has-hover",
  "zen-user-show",
  "zen-has-empty-tab",
  "flash-popup",
  "has-popup-menu",
  "movingtab",
  "zen-compact-mode-active",
  "style",
];
// How long Zen's sidebar stays after the pointer leaves for this sidebar's
// popups or buttons, so moving between the two doesn't hide both.
const RELEASE_DELAY = 150;

/**
 * Attaches the second sidebar to Zen's own sidebar in compact mode: it hides
 * when Zen hides its sidebar and shows when Zen shows it, instead of staying
 * on screen next to a hidden one. Each part is a setting, so it can be
 * turned off or narrowed (same side only, own auto-hide, open panel).
 */
export class ZenCompactSync {
  constructor() {
    this.attach = true;
    this.side = "same";
    this.replaceAutoHide = true;
    this.hidePanel = false;
    /** Whether this sidebar currently follows Zen's. */
    this.syncing = false;
    /** The state last applied while syncing: true shown, false hidden. */
    this.lastShown = null;
    this.pointerInside = false;
    this.releaseTimer = null;
    this.observer = null;
    this.#setupListeners();
  }

  #setupListeners() {
    const options = [
      [SidebarEvents.EDIT_SIDEBAR_ZEN_COMPACT_ATTACH, "attach"],
      [SidebarEvents.EDIT_SIDEBAR_ZEN_COMPACT_ATTACH_SIDE, "side"],
      [
        SidebarEvents.EDIT_SIDEBAR_ZEN_COMPACT_ATTACH_AUTO_HIDE,
        "replaceAutoHide",
      ],
      [SidebarEvents.EDIT_SIDEBAR_ZEN_COMPACT_ATTACH_PANEL, "hidePanel"],
    ];
    for (const [event, key] of options) {
      listenEvent(event, (e) => {
        this[key] = e.detail.value;
        this.update();
      });
    }
    // What decides whether to follow Zen's sidebar changes with these, and
    // applying them re-shows this sidebar: apply Zen's state again.
    for (const event of [
      SidebarEvents.EDIT_SIDEBAR_VISIBILITY,
      SidebarEvents.EDIT_SIDEBAR_POSITION,
    ]) {
      listenEvent(event, () => {
        this.lastShown = null;
        this.update();
      });
    }

    // The sidebar's own popups hold Zen's sidebar open, as its main button
    // popup would otherwise close with it.
    for (const type of ["popupshown", "popuphidden"]) {
      window.addEventListener(type, () => this.#onPopupChange());
    }
  }

  /**
   * @param {object} settings
   * @param {boolean} settings.zenCompactAttach
   * @param {string} settings.zenCompactAttachSide
   * @param {boolean} settings.zenCompactAttachAutoHide
   * @param {boolean} settings.zenCompactAttachPanel
   */
  loadSettings(settings) {
    this.attach = settings.zenCompactAttach;
    this.side = settings.zenCompactAttachSide;
    this.replaceAutoHide = settings.zenCompactAttachAutoHide;
    this.hidePanel = settings.zenCompactAttachPanel;
    this.#observe();
    this.update();
  }

  /**
   * @returns {boolean} Whether this window runs Zen's compact mode manager.
   */
  static isZen() {
    return (
      !!window.gZenCompactModeManager &&
      !!document.getElementById("navigator-toolbox")
    );
  }

  #observe() {
    if (this.observer || !ZenCompactSync.isZen()) {
      return;
    }
    this.observer = new MutationObserver(() => this.update());
    this.observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ROOT_ATTRIBUTES,
    });
    this.observer.observe(this.#toolbox, {
      attributes: true,
      attributeFilter: TOOLBOX_ATTRIBUTES,
    });

    const main = SidebarElements.sidebarMain;
    main.addEventListener("mouseenter", () => {
      this.pointerInside = true;
      this.#holdZenSidebar();
    });
    main.addEventListener("mouseleave", () => {
      this.pointerInside = false;
      this.#scheduleRelease();
    });
  }

  get #toolbox() {
    return document.getElementById("navigator-toolbox");
  }

  /**
   * @returns {boolean} Whether Zen is in compact mode with its sidebar
   *   hidden until it's needed (not only its toolbar).
   */
  #zenHidesSidebar() {
    const root = document.documentElement;
    if (root.getAttribute("zen-compact-mode") !== "true") {
      return false;
    }
    return (
      root.getAttribute("zen-single-toolbar") === "true" ||
      PreferencesWrapper.getBoolPref("zen.view.compact.hide-tabbar", true)
    );
  }

  /**
   * @returns {boolean}
   */
  #sameSide() {
    const zenRight = document.documentElement.getAttribute("zen-right-side");
    const position = SidebarElements.sidebarWrapper.getPosition();
    return (zenRight === "true") === (position === "right");
  }

  /**
   * @returns {boolean} Whether this sidebar should follow Zen's right now.
   */
  #shouldSync() {
    if (!this.attach || !ZenCompactSync.isZen() || !this.#zenHidesSidebar()) {
      return false;
    }
    if (this.side === "same" && !this.#sameSide()) {
      return false;
    }
    const { autoHideSidebar } = SidebarControllers.sidebarController;
    return this.replaceAutoHide || !autoHideSidebar;
  }

  /**
   * @returns {boolean} Whether Zen's sidebar is on screen.
   */
  #zenSidebarShown() {
    return (
      this.#toolbox.matches(ZEN_SIDEBAR_SHOWN_SELECTOR) ||
      document.documentElement.getAttribute("zen-renaming-tab") === "true"
    );
  }

  /**
   * @returns {boolean} Whether this sidebar's own UI needs Zen's open.
   */
  #held() {
    return (
      this.pointerInside ||
      SidebarControllers.sidebarMainCollapser.isPanelOpened() ||
      SidebarElements.sidebarMain
        .getXUL()
        .querySelector(
          "toolbarbutton:not(.sb2-main-web-panel-button)[open]",
        ) !== null
    );
  }

  /**
   * Tells the stylesheet whether Zen floats its sidebar over the page, and
   * how far its edge is from the page's, so this sidebar can sit next to it
   * while it shows (css/sidebar_main.mjs). Zen only defines its own width
   * on the sidebar, out of this sidebar's reach.
   */
  #publishLayout() {
    const root = document.documentElement;
    const floating = ZenCompactSync.isZen() && this.#zenHidesSidebar();
    root.toggleAttribute("sb2-zen-floating", floating);
    if (!floating) {
      root.style.removeProperty("--sb2-zen-sidebar-offset");
      return;
    }
    const toolbox = this.#toolbox;
    const style = getComputedStyle(toolbox);
    const container = requireBrowserContainerElement().getBoundingClientRect();
    const number = (value) => Number.parseFloat(value) || 0;
    const offset =
      root.getAttribute("zen-right-side") === "true"
        ? number(style.right) +
          toolbox.offsetWidth -
          number(style.paddingLeft) -
          (window.innerWidth - container.right)
        : number(style.left) +
          toolbox.offsetWidth -
          number(style.paddingRight) -
          container.left;
    root.style.setProperty(
      "--sb2-zen-sidebar-offset",
      `${Math.max(0, Math.round(offset))}px`,
    );
  }

  /**
   * Shows or hides this sidebar to match Zen's. Call it whenever anything it
   * depends on changes.
   */
  update() {
    if (!SidebarControllers.sidebarMainCollapser) {
      return;
    }
    if (ZenCompactSync.isZen()) {
      this.#publishLayout();
    }
    const sync = this.#shouldSync();
    SidebarElements.sidebarMain.toggleAttribute("sb2-zen-attached", sync);
    const collapser = SidebarControllers.sidebarMainCollapser;
    if (!sync) {
      if (this.syncing) {
        this.syncing = false;
        this.lastShown = null;
        Logger.debug("Zen compact mode: detached from Zen's sidebar");
        this.#restore();
      }
      return;
    }
    this.syncing = true;
    // Zen lets its sidebar go as the pointer leaves it, even when the pointer
    // moved onto this one: take it back.
    if (
      !this.#toolbox.hasAttribute("zen-has-hover") &&
      (this.pointerInside || this.#held())
    ) {
      this.#holdZenSidebar();
    }
    const shown = this.#zenSidebarShown() || this.#held();
    if (shown === this.lastShown) {
      return;
    }
    this.lastShown = shown;
    Logger.debug(`Zen compact mode: ${shown ? "showing" : "hiding"} sidebar`);
    if (shown) {
      collapser.uncollapse({
        delay: 0,
        restoreLastOpenedWebPanel: this.hidePanel,
      });
    } else {
      collapser.collapse({ delay: 0, saveLastOpenedWebPanel: this.hidePanel });
    }
  }

  /** Goes back to what the sidebar's own settings say. */
  #restore() {
    const collapser = SidebarControllers.sidebarMainCollapser;
    if (SidebarControllers.sidebarController.autoHideSidebar) {
      collapser.collapse({ delay: 0 });
    } else if (collapser.collapsed()) {
      collapser.uncollapse({
        delay: 0,
        restoreLastOpenedWebPanel: this.hidePanel,
      });
    }
  }

  /** Keeps Zen's sidebar on screen next to this one. */
  #holdZenSidebar() {
    clearTimeout(this.releaseTimer);
    this.releaseTimer = null;
    if (!this.syncing) {
      return;
    }
    safeCall(() => {
      const manager = window.gZenCompactModeManager;
      manager.clearFlashTimeout?.("has-hover" + this.#toolbox.id);
      if (!this.#toolbox.hasAttribute("zen-has-hover")) {
        manager._setElementExpandAttribute(this.#toolbox, true);
      }
    }, "Second Sidebar: failed to keep Zen's sidebar open");
  }

  #scheduleRelease() {
    clearTimeout(this.releaseTimer);
    this.releaseTimer = setTimeout(() => {
      this.releaseTimer = null;
      if (!this.syncing || this.#held() || this.#toolbox.matches(":hover")) {
        return;
      }
      safeCall(() => {
        window.gZenCompactModeManager._setElementExpandAttribute(
          this.#toolbox,
          false,
        );
      }, "Second Sidebar: failed to let Zen's sidebar hide");
    }, RELEASE_DELAY);
  }

  #onPopupChange() {
    if (!this.syncing) {
      return;
    }
    if (this.#held()) {
      this.#holdZenSidebar();
    } else {
      this.#scheduleRelease();
    }
  }
}
