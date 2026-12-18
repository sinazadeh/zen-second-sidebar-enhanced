import { Settings } from "./settings.mjs";

const PREF = "second-sidebar.settings";

export class SidebarSettings {
  /**
   *
   * @param {object} params
   * @param {string} params.position
   * @param {string} params.padding
   * @param {boolean} params.allowWindowDragging
   * @param {string} params.newWebPanelPosition
   * @param {string} params.newWebPanelSpaces "all" or "current" (Zen's spaces)
   * @param {string} params.defaultFloatingOffset
   * @param {boolean} params.autoHideBackButton
   * @param {boolean} params.autoHideForwardButton
   * @param {string} params.containerBorder
   * @param {string} params.webPanelMiddleClickAction
   * @param {string} params.tooltip
   * @param {boolean} params.tooltipFullUrl
   * @param {boolean} params.autoHideSidebar
   * @param {string} params.autoHideSidebarBehavior
   * @param {boolean} params.autoHideEdgeGap
   * @param {string} params.autoHideOverlayGap
   * @param {boolean} params.sidebarWidgetHideWebPanel
   * @param {string} params.sidebarWidgetShortcut
   * @param {string} params.lastWebPanelShortcut
   * @param {string} params.nextWebPanelShortcut
   * @param {string} params.previousWebPanelShortcut
   * @param {boolean} params.hideSidebarAnimated
   * @param {boolean} params.hideToolbarAnimated
   * @param {boolean} params.enableSidebarBoxHint
   * @param {boolean} params.showOpenInSidebarItems
   * @param {boolean} params.showPreviewInSidebarItems
   * @param {string} params.linkClickModifier
   * @param {boolean} params.zenCompactAttach
   * @param {string} params.zenCompactAttachSide "same" or "any"
   * @param {boolean} params.zenCompactAttachAutoHide
   * @param {boolean} params.zenCompactAttachPanel
   */
  constructor({
    position = "right",
    padding = "small",
    allowWindowDragging = true,
    newWebPanelPosition = "before",
    newWebPanelSpaces = "all",
    defaultFloatingOffset = "small",
    autoHideBackButton = false,
    autoHideForwardButton = false,
    containerBorder = "left",
    webPanelMiddleClickAction = "open-tab",
    tooltip = "titleandurl",
    tooltipFullUrl = false,
    autoHideSidebar = false,
    autoHideSidebarBehavior = "inline",
    autoHideEdgeGap = true,
    autoHideOverlayGap = "small",
    sidebarWidgetHideWebPanel = false,
    sidebarWidgetShortcut = "",
    lastWebPanelShortcut = "",
    nextWebPanelShortcut = "",
    previousWebPanelShortcut = "",
    hideSidebarAnimated = true,
    hideToolbarAnimated = true,
    enableSidebarBoxHint = false,
    showOpenInSidebarItems = true,
    showPreviewInSidebarItems = true,
    linkClickModifier = "altshift",
    zenCompactAttach = true,
    zenCompactAttachSide = "same",
    zenCompactAttachAutoHide = true,
    zenCompactAttachPanel = false,
  }) {
    this.position = position;
    this.padding = padding;
    this.allowWindowDragging = allowWindowDragging;
    this.newWebPanelPosition = newWebPanelPosition;
    this.newWebPanelSpaces = newWebPanelSpaces;
    this.defaultFloatingOffset = defaultFloatingOffset;
    this.autoHideBackButton = autoHideBackButton;
    this.autoHideForwardButton = autoHideForwardButton;
    this.containerBorder = containerBorder;
    this.webPanelMiddleClickAction = webPanelMiddleClickAction;
    this.autoHideSidebar = autoHideSidebar;
    this.autoHideSidebarBehavior = autoHideSidebarBehavior;
    this.autoHideEdgeGap = autoHideEdgeGap;
    this.autoHideOverlayGap = autoHideOverlayGap;
    this.sidebarWidgetHideWebPanel = sidebarWidgetHideWebPanel;
    this.sidebarWidgetShortcut = sidebarWidgetShortcut;
    this.lastWebPanelShortcut = lastWebPanelShortcut;
    this.nextWebPanelShortcut = nextWebPanelShortcut;
    this.previousWebPanelShortcut = previousWebPanelShortcut;
    this.tooltip = tooltip;
    this.tooltipFullUrl = tooltipFullUrl;
    this.hideSidebarAnimated = hideSidebarAnimated;
    this.hideToolbarAnimated = hideToolbarAnimated;
    this.enableSidebarBoxHint = enableSidebarBoxHint;
    this.showOpenInSidebarItems = showOpenInSidebarItems;
    this.showPreviewInSidebarItems = showPreviewInSidebarItems;
    this.linkClickModifier = linkClickModifier;
    this.zenCompactAttach = zenCompactAttach;
    this.zenCompactAttachSide = zenCompactAttachSide;
    this.zenCompactAttachAutoHide = zenCompactAttachAutoHide;
    this.zenCompactAttachPanel = zenCompactAttachPanel;
  }

  /**
   * Every field above has a default in the constructor's destructuring, so
   * loading is just replaying whatever was saved (or nothing, for a field
   * an older version never wrote) over those defaults.
   *
   * @returns {SidebarSettings}
   */
  static load() {
    return new SidebarSettings(Settings.load(PREF) ?? {});
  }

  /**
   *
   * @returns {object}
   */
  toObject() {
    return { ...this };
  }

  save() {
    Settings.save(PREF, this.toObject());
  }
}
