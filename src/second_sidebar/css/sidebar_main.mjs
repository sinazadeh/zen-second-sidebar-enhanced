// Resolved relative to this module's own URL (whatever chrome:// origin the
// active userChrome loader actually served it from) rather than hardcoding
// a specific loader's alias (e.g. fx-autoconfig's chrome://userscripts/...),
// so the icons resolve under any loader.
const SIDEBAR_LEFT_ICON = new URL("../icons/sidebar-left.svg", import.meta.url)
  .href;
const SIDEBAR_RIGHT_ICON = new URL(
  "../icons/sidebar-right.svg",
  import.meta.url,
).href;

export const SIDEBAR_MAIN_CSS = `
  #sb2-main {
    display: flex;
    flex-direction: column;
    justify-content: var(--sb2-main-web-panel-buttons-position);
    gap: var(--space-small);
    top: 0;
    height: 100%;
    padding: 0 var(--sb2-main-padding) var(--space-small) var(--sb2-main-padding);
    overflow-y: scroll;
    scrollbar-width: none;

    &[overlay="true"] {
      position: absolute;
      z-index: 9999;
      background-color: var(--toolbox-background-color, var(--toolbox-bgcolor));
      box-shadow: var(--content-area-shadow);

      @media (-moz-windows-mica) {
        /* The toolbox color can be translucent with Mica. Paint it over the
           same opaque fallback Firefox uses for its expanding sidebar. */
        background-color: light-dark(#e8e8e8, #202020);
        background-image: image(var(--toolbox-background-color, var(--toolbox-bgcolor)));
      }
    }

    toolbarpaletteitem[place="panel"][id^="wrapper-customizableui-special-spring"], toolbarspring {
      flex: 1;
      min-height: 10px;
      max-height: 112px;
      min-width: unset;
      max-width: unset;
    }

    .toolbaritem-combined-buttons {
      justify-content: center;
      margin-inline: 0;
    }

    .toolbarbutton-1 {
      padding: 0 !important;
    }

    /* Where a dragged web panel button will go */
    > [sb2-drop="before"] {
      box-shadow: 0 -3px 0 -1px AccentColor;
    }
    > [sb2-drop="after"] {
      box-shadow: 0 3px 0 -1px AccentColor;
    }
  }

  :root:has(#zen-tabbox-wrapper) {
    &:has(#sb2-wrapper[position="right"]):not([zen-right-side="true"]) #zen-tabbox-wrapper {
      margin-right: 0;
    }

    &:has(#sb2-wrapper[position="left"])[zen-right-side="true"] #zen-tabbox-wrapper {
      margin-left: 0;
    }

    /* An overlay sidebar (auto-hide set to overlay) is out of the flow, so
       nothing takes the place of the gap Zen keeps at the window edge: keep
       it as padding instead, unless the user wants the page to reach the
       edge (edge-gap="false", "Keep page gap at window edge"). The sidebar is
       positioned against the padding box, so it still sits at the window
       edge and slides out of sight. Zen drops its gap in DOM fullscreen, so
       this does too. */
    &:not([inDOMFullscreen="true"]):has(#sb2-wrapper[position="right"] #sb2-main[overlay="true"]:not([edge-gap="false"])):not([zen-right-side="true"]) #zen-tabbox-wrapper {
      padding-right: var(--zen-element-separation, 6px);
    }

    &:not([inDOMFullscreen="true"]):has(#sb2-wrapper[position="left"] #sb2-main[overlay="true"]:not([edge-gap="false"]))[zen-right-side="true"] #zen-tabbox-wrapper {
      padding-left: var(--zen-element-separation, 6px);
    }

    /* A collapsed sidebar only slides out of the window: its shadow would
       still paint a strip along the edge. Stop painting it once the slide-out
       has finished, as the Nova styles do. */
    #sb2-main[sb2-collapsed] {
      visibility: hidden;
    }

    #sb2-main {
      height: 100%;
      margin-block: 0;
      min-width: calc(var(--zen-toolbar-button-size, 16px) + var(--toolbarbutton-padding-outer, 4px) * 2 + var(--zen-toolbar-button-inner-padding, 6px) * 2);
      background: var(--sb2-zen-surface);
      color: var(--toolbox-textcolor, var(--sidebar-text-color));
      border: var(--sb2-zen-border);
      box-shadow: none;
      box-sizing: border-box;
      scrollbar-width: none;
      backdrop-filter: blur(24px);
    }

    #sb2-wrapper[position="right"] #sb2-main {
      margin-inline-start: var(--zen-element-separation, 6px);
      margin-inline-end: 0;
      border-radius: var(--sb2-zen-radius) 0 0 var(--sb2-zen-radius);
      border-inline-end: none;
      box-shadow: -2px 0 8px color-mix(in srgb, black 12%, transparent);
    }

    #sb2-wrapper[position="left"] #sb2-main {
      margin-inline-start: 0;
      margin-inline-end: var(--zen-element-separation, 6px);
      border-radius: 0 var(--sb2-zen-radius) var(--sb2-zen-radius) 0;
      border-inline-start: none;
      box-shadow: 2px 0 8px color-mix(in srgb, black 12%, transparent);
    }

    /* Overlay clearance is additional to Zen's page-edge separation. The
       latter preserves the page border; this inset keeps that edge and its
       scrollbar reachable while the sidebar is expanded. */
    #sb2-wrapper[position="right"] #sb2-main[overlay="true"] {
      right: var(--sb2-auto-hide-overlay-gap, 0px);
    }

    #sb2-wrapper[position="left"] #sb2-main[overlay="true"] {
      left: var(--sb2-auto-hide-overlay-gap, 0px);
    }

    #sb2-wrapper[position="right"] #sb2-main[overlay="true"]:not([edge-gap="false"]) {
      right: calc(
        var(--zen-element-separation, 6px) +
          var(--sb2-auto-hide-overlay-gap, 0px)
      );
    }

    #sb2-wrapper[position="left"] #sb2-main[overlay="true"]:not([edge-gap="false"]) {
      left: calc(
        var(--zen-element-separation, 6px) +
          var(--sb2-auto-hide-overlay-gap, 0px)
      );
    }

    #sb2-main[overlay="true"]:not([overlay-gap="off"]) {
      border-radius: var(--sb2-zen-radius);
    }

    /* In compact mode Zen floats its sidebar over the page while it shows.
       Without attaching, sit next to it instead of under it, using the edge
       the controller measured (--sb2-zen-sidebar-offset, ZenCompactSync). */
    &:is(
      [sb2-zen-floating]:has(
          #navigator-toolbox:is(
              [zen-has-hover],
              [zen-user-show],
              [zen-has-empty-tab],
              [flash-popup],
              [has-popup-menu],
              [movingtab],
              [zen-compact-mode-active]
            )
        ),
      [sb2-zen-floating][zen-renaming-tab="true"]
    ):not([zen-right-side="true"]) #sb2-wrapper[position="left"] #sb2-main:not([sb2-zen-attached]) {
      margin-inline-start: var(--sb2-zen-sidebar-offset, 0px);
    }

    &:is(
      [sb2-zen-floating]:has(
          #navigator-toolbox:is(
              [zen-has-hover],
              [zen-user-show],
              [zen-has-empty-tab],
              [flash-popup],
              [has-popup-menu],
              [movingtab],
              [zen-compact-mode-active]
            )
        ),
      [sb2-zen-floating][zen-renaming-tab="true"]
    )[zen-right-side="true"] #sb2-wrapper[position="right"] #sb2-main:not([sb2-zen-attached]) {
      margin-inline-end: var(--sb2-zen-sidebar-offset, 0px);
    }

    /* Attached to Zen's sidebar (ZenCompactSync): show over the page next to
       it, as Zen's own floating sidebar does, so the page doesn't move. The
       collapse margin still slides it out from behind Zen's sidebar. */
    #sb2-main[sb2-zen-attached] {
      position: absolute;
      z-index: 9999;
    }

    &[sb2-zen-floating] #sb2-wrapper[position="left"] #sb2-main[sb2-zen-attached] {
      left: 0;
    }

    &[sb2-zen-floating] #sb2-wrapper[position="right"] #sb2-main[sb2-zen-attached] {
      right: 0;
    }

    &:not([zen-right-side="true"]) #sb2-wrapper[position="left"] #sb2-main[sb2-zen-attached] {
      left: var(--sb2-zen-sidebar-offset, 0px);
    }

    &[zen-right-side="true"] #sb2-wrapper[position="right"] #sb2-main[sb2-zen-attached] {
      right: var(--sb2-zen-sidebar-offset, 0px);
    }

    #sb2-main:is([overlay="true"], [sb2-zen-attached]) {
      background: var(--sb2-zen-overlay-surface);
      box-shadow:
        0 0 0 1px color-mix(in srgb, var(--toolbox-textcolor, currentColor) 12%, transparent),
        var(--sb2-zen-shadow);

      /* Zen's own floating sidebar is translucent only with this option. */
      @media -moz-pref("zen.theme.acrylic-sidebar") {
        background: var(--sb2-zen-overlay-acrylic-surface);
        backdrop-filter: blur(42px);
      }
    }

    .sb2-main-button {
      border-radius: var(--toolbarbutton-border-radius, 6px);
    }

    .sb2-main-button > stack.toolbarbutton-badge-stack {
      border-radius: var(--toolbarbutton-border-radius, 6px);
    }

    .sb2-main-button:hover > stack.toolbarbutton-badge-stack {
      background: var(--sb2-zen-surface-hover) !important;
    }

    .sb2-main-button[open] > stack.toolbarbutton-badge-stack,
    .sb2-main-button[checked] > stack.toolbarbutton-badge-stack {
      background: var(--sb2-zen-surface-active) !important;
    }
  }

  #sb2-main[fullscreenShouldAnimate] {
    transition: 0.8s margin-right ease-out, 0.8s margin-left ease-out;
  }

  #sb2-main[shouldAnimate] {
    transition: 0.2s margin-right ease-out, 0.2s margin-left ease-out;
  }

  :root[customizing] {
    #sb2-main {
      min-width: unset !important;
      margin-left: 0px !important;
      margin-right: 0px !important;
    }
  }

  .sb2-main-button {
    position: relative;
    padding: 0;

    .sb2-sound-icon {
      position: relative;
      display: none;
      height: 16px;
      width: 16px;
      top: calc(var(--toolbarbutton-inner-padding, var(--toolbarbutton-padding-inner)) + 2px);
      right: calc(-1 * var(--toolbarbutton-inner-padding, var(--toolbarbutton-padding-inner)) - 2px);
      padding: 2px;
      background-position: center;
      background-repeat: no-repeat;
      border-radius: var(--border-radius-circle);
      background-color: color-mix(in srgb, var(--toolbar-bgcolor, var(--toolbar-background-color)) 50%, transparent);
      fill: var(--toolbar-color, var(--toolbar-text-color));

      &[soundplaying] {
        display: flex;
        background-image: url("chrome://browser/skin/tabbrowser/tab-audio-playing-small.svg");
      }

      &[muted] {
        display: flex;
        background-image: url("chrome://browser/skin/tabbrowser/tab-audio-muted-small.svg");
      }

      &[hidden] {
        display: none;
      }
    }

    .sb2-notification-badge {
      display: none;
      position: relative;
      justify-content: center;
      align-items: center;
      width: 16px;
      height: 16px;
      top: calc(-1 * var(--toolbarbutton-inner-padding, var(--toolbarbutton-padding-inner)) - 2px);
      right: calc(-1 * var(--toolbarbutton-inner-padding, var(--toolbarbutton-padding-inner)) - 2px);
      border-radius: var(--border-radius-circle);
      background-color: color-mix(in srgb, var(--toolbar-bgcolor, var(--toolbar-background-color)) 50%, transparent);

      &[value] {
        display: flex;
      }

      &[hidden] {
        display: none;
      }

      span {
        color: var(--toolbar-color, var(--toolbar-text-color));
      }
    }
  }

  /* A panel limited to other Zen spaces (see WebPanelButton#setOutsideSpace). */
  :root:not([customizing]) .sb2-main-web-panel-button[sb2-outside-space] {
    display: none !important;
  }

  /* Keep the active web panel visually in sync with Firefox's selected tab.
     The ID raises specificity above the native toolbarbutton [open] rule. */
  #sb2-main .sb2-main-web-panel-button[open] > .toolbarbutton-badge-stack {
    background-color: var(
      --tab-background-color-selected,
      var(--toolbarbutton-background-color-active)
    );
    box-shadow: var(--tab-box-shadow-selected, none);
  }

  .sb2-main-button[temporary="true"] > stack.toolbarbutton-badge-stack {
    background-color: var(
      --attention-dot-color,
      var(--button-attention-dot-color, var(--color-accent-attention, AccentColor))
    ) !important;
  }

  .sb2-main-button:not([image]):not([loading]) .toolbarbutton-icon {
    list-style-image: url("chrome://global/skin/icons/security.svg");
  }

  .sb2-main-button[loading] .toolbarbutton-icon {
    list-style-image: url("chrome://global/skin/icons/loading.svg");
  }

  .sb2-main-button[unloaded="true"] {
    .toolbarbutton-icon {
      opacity: var(--toolbarbutton-disabled-opacity, var(--toolbarbutton-opacity-disabled));
    }
  }

  #widget-overflow-fixed-list .sb2-main-button {
    padding: var(--panel-menuitem-padding, var(--arrowpanel-menuitem-padding));
  }

  :root:has(#sb2-wrapper[position="left"]) {
    #sb2-main {
      left: 0;
    }

    #sb2-collapse-button {
      list-style-image: url("${SIDEBAR_LEFT_ICON}");
    }
  }

  :root:has(#sb2-wrapper[position="right"]) {
    #sb2-main {
      right: 0;
    }

    #sb2-collapse-button {
      list-style-image: url("${SIDEBAR_RIGHT_ICON}");
    }
  }

  @media -moz-pref("browser.nova.enabled") {
    #sb2-main {
      box-sizing: border-box;
      border: var(--sb2-nova-card-border-width) solid var(--sb2-nova-border-color);
      border-radius: var(--sb2-nova-connected-radius);

      /* Negative margins collapse the layout box, but chrome-block paint can
         still extend past it as a border or shadow. Stop painting only after
         the slide-out transition has completed. */
      &[sb2-collapsed] {
        visibility: hidden;
      }

      &[overlay="true"] {
        color: var(--toolbox-text-color, var(--toolbar-text-color));
        background-color: light-dark(#e8e8e8, #202020);
        background-image:
          var(--toolbox-background-gradient, image(transparent)),
          image(var(--toolbox-background-color, var(--toolbox-bgcolor)));
        background-size: 100vw 100vh, auto;
        border-width: var(--border-width, 1px);
        border-radius: var(--sb2-nova-radius);

        :root[sb2-nova-card-layout] & {
          background-color: var(--toolbox-background-color, var(--toolbox-bgcolor));
          background-image: none;
          background-size: auto;
        }

        :root[sb2-nova-card-layout][lwtheme] &:-moz-window-inactive {
          color: var(--toolbox-text-color-inactive, var(--toolbox-text-color));
          background-color: var(
            --toolbox-background-color-inactive,
            var(--toolbox-background-color, var(--toolbox-bgcolor))
          );
        }
      }

      /* Firefox's Stable card layout uses the toolbar surface for built-in
         themes in both the persistent and expanding launcher states. */
      :root[sb2-nova-card-layout]:not([lwtheme]) & {
        background-color: var(--sb2-nova-sidebar-surface-color);
      }
    }

    /* Nova's selected tab is a filled surface with an accent border. Matching
       both layers keeps the active panel visible even when Mica is enabled. */
    #sb2-main .sb2-main-web-panel-button[open] > .toolbarbutton-badge-stack {
      box-sizing: border-box;
      border: var(--border-width, 1px) solid transparent;
      padding: calc(
        var(--toolbarbutton-inner-padding, var(--toolbarbutton-padding-inner)) -
          var(--border-width, 1px)
      );
      background:
        var(--tab-border-color-accent, transparent) border-box border-area,
        var(
            --tab-background-color-selected,
            var(--toolbarbutton-background-color-active)
          )
          padding-box;
    }

    #sb2-wrapper[position="left"] #sb2-main[overlay="true"] {
      background-position-x: 0%;
    }

    #sb2-wrapper[position="right"] #sb2-main[overlay="true"] {
      background-position-x: 100%;
    }

    :root[sizemode="maximized"] {
      #sb2-main {
        border-end-start-radius: 0;
        border-end-end-radius: 0;
        border-block-end-width: 0;
      }

      #sb2-wrapper[position="left"] #sb2-main {
        border-start-start-radius: 0;
        border-inline-start-width: 0;
      }

      #sb2-wrapper[position="right"] #sb2-main {
        border-start-end-radius: 0;
        border-inline-end-width: 0;
      }
    }

    /* Firefox 155 keeps the card model in compact density even though its
       window-gap token is zero. Preserve the one content-facing top corner. */
    :root[uidensity="compact"] #sb2-wrapper[position="left"] #sb2-main {
      border-start-end-radius: var(--sb2-nova-card-radius);
    }

    :root[uidensity="compact"] #sb2-wrapper[position="right"] #sb2-main {
      border-start-start-radius: var(--sb2-nova-card-radius);
    }

    :root:is([inFullscreen], [inDOMFullscreen], [fullscreenNavToolboxHidden]) #sb2-main {
      border: none;
      border-radius: 0;
    }
  }
`;
