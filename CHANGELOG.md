# Changelog

Notable changes to this fork. Versions match `version` in `theme.json`; once
a version reaches `main`, it's published as a GitHub release with its notes
below (see `.github/workflows/release.yml`).

## [Unreleased]

## [1.16.1] - 2026-12-18

### Changed

- On the settings page, **Replace auto-hide while attached** is dimmed unless
  both attaching and **Auto-hide sidebar** are on, and the auto-hide and
  **Hide web panel when sidebar is hidden** descriptions mention how they work
  with attaching.

### Fixed

- Changing auto-hide or the sidebar's side while attached to Zen's compact-mode
  sidebar no longer leaves this sidebar showing after Zen's has hidden.
- With attaching on the right side and auto-hide set to overlay, the sidebar
  sits at the window edge instead of being moved in by the overlay clearance.

## [1.16.0] - 2026-12-18

### Added

- In Zen's compact mode, the second sidebar now attaches to Zen's own sidebar:
  it hides when Zen hides its sidebar and shows with it, and appears next to
  it over the page instead of staying behind or under it. Under **Sidebar
  settings → Zen compact mode** you can turn this off, attach only on the same
  side or on either side, let Zen's sidebar replace auto-hide, and hide the
  open web panel with the sidebar.

### Fixed

- In compact mode, the sidebar no longer sits under Zen's floating sidebar when
  it shows, and no longer leaves a gap while Zen's sidebar is hidden.

## [1.15.2] - 2026-12-09

### Fixed

- The startup-cache note on the settings page lines its text and button up
  and wraps on narrow windows.

## [1.15.1] - 2026-12-09

### Changed

- **Clear startup cache…** is now a button, and asks for confirmation in a
  dialog on the page instead of the browser's prompt.

## [1.15.0] - 2026-12-09

### Added

- The settings page's startup-cache reminder now has a **Clear startup cache…**
  button that clears it and restarts the browser, so you no longer need
  `about:support`.

## [1.14.1] - 2026-12-09

### Fixed

- Importing web panels now restores their missing sidebar buttons. If you
  imported a backup and only the **+** button appeared, import its **Web panels**
  again and restart the browser.
- Backup import skips panels whose extension address is unavailable in the
  current profile and shows how many it skipped. If every panel is skipped,
  the current panel list is kept.

## [1.14.0] - 2026-12-06

### Added

- Web panels with **Hide toolbar** enabled can now keep the toolbar hidden
  when you hover at the top edge. Turn off **Show hidden toolbar on hover**
  in **Edit web panel**.

### Fixed

- Opening a browser window keeps focus in the address bar while web panels
  initialize.
- Toolbar customization works with Firefox 160's CustomizeMode changes.
- On Linux with Firefox's Nova theme, the inline sidebar follows the window
  colors with both horizontal and vertical tabs.

## [1.13.13] - 2026-11-26

### Fixed

- A web panel's keyboard shortcut now closes it normally when focus is inside
  the panel, instead of briefly closing and immediately reopening it.

## [1.13.12] - 2026-11-10

### Fixed

- In Zen's compact mode with the toolbar hidden, the toolbar slid over the
  page as a translucent bar and shifted the page up when shown. The sidebar no
  longer overrides Zen's compact toolbar.
- An auto-hide sidebar in overlay mode was translucent in Zen. It's opaque
  now, like Zen's own floating sidebar, and translucent only with Zen's
  **Acrylic sidebar** option.

## [1.13.11] - 2026-11-08

### Fixed

- With the sidebar on the left and **Auto-hide sidebar** on, the hidden
  sidebar couldn't be shown in Zen when its own sidebar was visible: the hover
  area was at the window edge, over Zen's sidebar. It's now at the edge of the
  page, where the sidebar appears, on either side.

### Changed

- The settings page dims the visibility settings that don't apply to the
  current choice (for example the overlay options without auto-hide) and says
  what to turn on.

## [1.13.10] - 2026-11-07

### Changed

- The settings page's support links read as two matching buttons (**Star the
  project**, **Sponsor development**), and the startup-cache reminder uses a
  neutral info style instead of an error-red one.

## [1.13.9] - 2026-11-07

### Changed

- Refined the settings page with a responsive mobile layout, larger touch
  targets, a desktop section navigator, clearer startup-cache notice, and
  improved keyboard, dialog, preview and reduced-motion accessibility.

## [1.13.8] - 2026-10-28

### Added

- The startup-cache reminder links directly to `about:support`, where Zen's
  startup cache can be cleared.

## [1.13.7] - 2026-10-28

### Added

- A weekly GitHub Actions check reads Mozilla and WebKit release feeds plus an
  observed Samsung Internet user-agent catalog. When a fixed web-panel user
  agent is stale, it updates the source and exact-version tests, bumps the patch
  version, and opens or refreshes an automation pull request.

### Changed

- Updated the Galaxy phone and tablet presets to Samsung Internet 31 with
  Chromium 148.

## [1.13.6] - 2026-10-28

### Changed

- Updated the iPhone user agent to Safari 27.2 and the Firefox Mobile fallback
  to Firefox 159. Tests now pin every fixed browser version so stale user-agent
  presets are caught explicitly.

## [1.13.5] - 2026-10-28

### Added

- A red note at the bottom of the settings-page introduction recommends
  clearing the startup cache after each update.

## [1.13.4] - 2026-10-28

### Added

- Sine shows its gear button for Second Sidebar again, and clicking it opens
  the dedicated **Sidebar settings** page. The Sine preferences file is an
  empty marker, so it does not duplicate any settings or mirrored preferences.

## [1.13.3] - 2026-10-28

### Added

- **Overlay sidebar clearance** under **Sidebar settings → Visibility** lets
  Zen users choose how far an auto-hidden overlay sidebar sits inward, from
  **Off** through seven gap sizes. The default **Small** clearance leaves the
  page edge and scrollbar reachable.

### Changed

- **Keep gap at window edge** is now named **Keep page gap at window edge** to
  clarify that it preserves Zen's spacing around the page and prevents the
  page's outer border from being clipped in overlay mode.
- Sidebar settings are now edited only through **Sidebar settings**. The Sine
  preferences dialog, its gear-button interception and the individual
  `second-sidebar.*` preferences that mirrored each setting have been removed;
  the main `second-sidebar.settings` preference remains the stored source of
  truth.

## [1.13.2] - 2026-10-26

### Added

- **Middle-click action** under **Sidebar settings → Web panel button**:
  choose whether middle-clicking a panel button opens its current page in a
  background tab, in the panel's container (the default), or unloads it.

## [1.13.1] - 2026-10-24

### Added

- Links below the settings-page introduction to star the project on GitHub or
  sponsor its continued development.

## [1.13.0] - 2026-10-19

### Added

- The settings page has the sidebar's keyboard shortcuts and a **Backup**
  card. **Export…** asks whether to save the sidebar settings, your web
  panels or both; **Import…** shows what a backup holds and asks what to
  restore from it. Backups keep web panels in the order of their buttons.

### Changed

- **Sidebar settings** (right-click the sidebar) opens the settings page,
  which now has every sidebar setting. The settings popup and the separate
  **Settings page...** item are gone.

## [1.12.1] - 2026-10-19

### Fixed

- Sine's gear button for this mod opened Sine's own settings dialog instead
  of the settings page after **about:preferences** was reloaded, or when it
  was a tab restored from the last session.

## [1.12.0] - 2026-10-19

### Added

- **iCloud Hide My Email** in the web panel presets: iCloud.com opened on its
  Hide My Email window, to make and manage addresses without an extension.
- The **iCloud Hide My Email** and **Hide My Email+** extensions in the
  presets, when installed. Like 1Password, they have no sidebar page, so the
  panel opens their popup, with **Reload when address changes** on so a new
  address is labeled with the current site.

## [1.11.0] - 2026-10-18

### Added

- **Drag a web panel's button** up or down the sidebar to move it, without
  **Customize Toolbar...**. A line shows where it will go; the new order is
  saved and every window follows it.
- **Esc** as a keyboard shortcut, alone or with modifiers. Pressing it in a
  shortcut box used to ask to discard the settings (or close **Edit web
  panel**) instead of recording it. An Esc shortcut runs only when Esc isn't
  closing a menu or popup or used by the browser.

### Changed

- Clicking the open panel's button closes it when the button is released
  rather than pressed, so it can be dragged without closing the panel.
  Opening a panel still happens as soon as you press.

## [1.10.0] - 2026-10-17

### Added

- A **settings page**: the sidebar settings in a tab, as cards of switches
  and buttons with a preview of the sidebar (position, width, auto-hide,
  container indicator, tooltips, floating panel offset). Changes apply right
  away, in every window. Open it with **Settings page...** in the sidebar's
  right-click menu, or the gear button of the mod in Sine, which used to open
  Sine's settings dialog. Its format follows the settings page of
  [Tab Groups](https://github.com/oom333/zen-tab-groups) by oom333.

## [1.9.0] - 2026-10-10

### Added

- **1Password** in the web panel presets, when it's installed. It has no
  sidebar page, so the panel opens its toolbar popup, with **Reload when
  address changes** on, as for Bitwarden.

## [1.8.0] - 2026-10-09

### Added

- **Open in New Tab** in a panel button's right-click menu, as in the
  panel toolbar's More menu: opens the panel's page in a new tab, in the
  panel's container (Ctrl+click: in the background). For an unloaded panel
  it opens the page the panel would open on.

## [1.7.1] - 2026-10-03

### Fixed

- In Zen, opening or switching web panels no longer fills the Browser
  Console with `can't access property "hasAttribute", tab is undefined`
  errors from Zen's split view, or "Workspace element or object not found"
  warnings when a panel is added. Zen's split view, spaces, folders and
  Glance took the panels' own tabs for the browser window's.

## [1.7.0] - 2026-10-03

### Added

- **Duplicate web panel** in a panel button's right-click menu: adds a copy
  of the panel with all its settings except its keyboard shortcut, for
  example to open the same site in another container.
- **Mute all web panels** / **Unmute all web panels** in the sidebar's
  right-click menu, for every loaded panel in every window.
- More website presets: Discord, Gmail, Google Keep, Messenger, Notion,
  Outlook, Perplexity, Slack and Spotify.
- In Zen, **Spaces** in **Edit web panel**: limit a web panel to the spaces
  (workspaces) you pick. In other spaces its button is hidden, and if it was
  open it closes; coming back to a space opens the panel you had open there
  again. **Sidebar settings → New panels show in** can start new panels in
  the current space instead of all of them.

### Changed

- **Import settings** now resets a setting whose value in the file is
  invalid (of the wrong type, or not one the sidebar offers) to its default,
  instead of using it, and says how many there were.

### Fixed

- A panel button's right-click menu no longer keeps **Edit**, **Delete** and
  **Mute** disabled for good after it once opened without finding its panel.

## [1.6.0] - 2026-10-03

### Added

- **User Agent** web panel setting, in **Edit web panel** and the panel
  toolbar's **More** menu, replaces **Mobile View**: **Default** (the
  browser's own), **Firefox Mobile**, **Galaxy Phone**, **Galaxy Tab**,
  **iPhone** or **Custom**, which sends a user agent you enter.
- **Open Tab in Second Sidebar** and **Preview Tab in Second Sidebar** at the
  end of a tab's right-click menu: they open the tab's page as a web panel,
  in the tab's container. **Sidebar settings → Links, bookmarks and tabs**
  (renamed from **Links and bookmarks**) hides them along with the other
  **Open…** and **Preview…** items.
- **Open next web panel** and **Open previous web panel** keyboard shortcuts
  in **Sidebar settings**. They go through the panels in the order of their
  buttons, wrapping around at the ends.
- The README now describes every feature and setting itself, instead of
  pointing to the upstream README.

### Changed

- Panels in mobile view (from **Mobile View** or a preset) now identify as
  Firefox for Android, matching your browser's version, instead of a 2020
  Samsung browser that some sites no longer support. Choose **Galaxy Phone**
  to look like a current Samsung phone instead.
- Settings exports are now format version 2. Older versions of Second
  Sidebar can't import them; this version still imports older exports.

### Fixed

- Ctrl+Shift+W (Cmd+Shift+W on macOS) closes the window again, as does
  **Close Window** chosen from the menu with the keyboard. Only clicking it
  worked.
- Preview panels, and panels set to **Temporary**, no longer come back after
  a restart (in every window) or end up in settings exports. Turning
  **Temporary** on or off now applies in every window, so they no longer
  disagree about whether to save a panel.
- A web panel's notification badge no longer shows numbers from its page
  title that aren't unread counts, such as "Top 10" or a year in brackets.
  Counts like "(99+)" now show as well.

## [1.5.1] - 2026-10-03

### Fixed

- **Reload when address changes** (on for the Bitwarden preset) no longer
  reloads a closed panel on every tab switch, which made the browser slower
  over time: a panel reloads only while it's open, and a closed one reloads
  once when it's opened, if the site changed in the meantime. Switching
  through several tabs quickly reloads it once.
- In Zen, closing the sidebar now deselects the web panel that was open.
  Its page kept running as if it were on screen, its button stayed
  highlighted, and **Unload from memory after closing** didn't unload it.
- The hidden window behind the web panels no longer fills the Browser
  Console with `this.controller is undefined` errors from its address bar
  on every page load in a panel.

## [1.5.0] - 2026-09-29

### Added

- In Zen, **Keep gap at window edge** (shown when **Auto-hide sidebar** is set
  to overlay, on by default): turn it off to let the page reach the window
  edge while the sidebar is hidden.

### Fixed

- In Zen, with **Auto-hide sidebar** set to overlay, the page no longer runs
  to the edge of the window on the sidebar's side, cutting off its border
  ([#23](https://github.com/sinazadeh/zen-second-sidebar-enhanced/issues/23)).
  It keeps the gap Zen leaves there, as when the sidebar is inline.
- In Zen, a hidden sidebar no longer leaves a faint shadow strip along the
  window edge.

### Changed

- Every version now has a GitHub release with its notes and a zip of `src/`
  for fx-autoconfig, and new versions are released automatically once the
  version bump reaches `main`.

## [1.4.0] - 2026-09-29

### Added

- Bookmarks and History menu entries have **Open in Second Sidebar** and
  **Preview in Second Sidebar** in their right-click menu (#27).
- Alt+Shift+click a link or a bookmark to preview it in the second sidebar
  (#27). **Sidebar settings → Links and bookmarks** can change this to Alt+click
  (in Zen, only with Glance set to another key) or turn it off.
- Settings to hide the **Open…** or **Preview… in Second Sidebar** menu items
  (#27).

## [1.3.4] - 2026-09-28

### Fixed

- In Zen, a floating web panel's toolbar no longer shows a translucent page
  behind it (#23). With Zen's acrylic option (on by default), the panel now
  has the same tint over its blur as Zen's own floating sidebar, instead of
  the blur alone.

## [1.3.3] - 2026-09-27

### Fixed

- In Zen, a floating web panel no longer lets the page behind it show through
  its toolbar with transparency themes or mods (#23). It now has the background
  Zen gives its own floating sidebar, or, with Zen's acrylic option on, blurs
  what's behind it the same way.

## [1.3.2] - 2026-09-27

### Fixed

- Opening a link from another app (the Windows Run box, an email client,
  another program) no longer closes the sidebar. The link went to the hidden
  window that holds the web panels, where it couldn't be seen; it now opens in
  the browser window.

## [1.3.1] - 2026-09-27

### Fixed

- A web panel's CSS selector containing quotes (such as
  `div[data-x='a b']`) now works. The selector is also passed to the page as
  plain text, so a selector in an imported settings file can no longer run
  its own code on the panel's website.
- Editing a second web panel's URL, icon or selector right after the first no
  longer cancels the first panel's update.
- Closing a browser window no longer keeps part of it in memory, still being
  called for every passkey (WebAuthn) prompt.
- If the web panels' window fails to start, the Browser Console now says so
  after 30 seconds, instead of the sidebar silently checking 100 times a
  second for as long as the window is open.

## [1.3.0] - 2026-09-26

### Added

- New Web Panel has a **Preset** list: common websites (ChatGPT, Claude,
  WhatsApp, Telegram, X...), in mobile view where that works better, and the
  sidebars of installed extensions, such as Bitwarden's vault, without
  looking up the extension's `moz-extension://` address (which differs in
  every profile). A preset only sets the URL, mobile view, favicon and
  whether the panel reloads when the address changes (on for Bitwarden).
- Web panels showing an extension page (`moz-extension://`) now get the
  extension's own icon instead of a generic one.

## [1.2.7] - 2026-09-25

### Fixed

- The find bar in a web panel still covered half the page with mods or
  `userChrome.css` that move the find bar into a column beside the page. It
  is now pinned across the bottom of the panel, whatever the page layout
  styles say.

## [1.2.6] - 2026-09-25

### Fixed

- Ctrl+T (new tab), Ctrl+Shift+T (reopen closed tab), Ctrl+L (address bar)
  and Ctrl+K (web search) pressed while a web panel has focus now act on the
  browser window instead of the panel's hidden one. In Zen, Ctrl+T in a
  panel did nothing visible, and Ctrl+Shift+T could bring back a closed
  panel's page.
- The find bar (Ctrl+F) in a web panel stays docked below the page, even
  with a theme, mod or `userChrome.css` that makes the find bar float, which
  in a panel covered half the page.

## [1.2.5] - 2026-09-24

### Fixed

- Web panel buttons no longer stay blank when a site's icon can't be loaded
  from its own server (seen with Instagram and GitHub until the panel was
  opened once). The icon stored in the browser's history is tried first,
  then the site's icon URL, Google's favicon service and finally a default
  icon, using the first that actually loads. A custom icon URL that doesn't
  load falls back to the site's own icon.

## [1.2.4] - 2026-09-24

### Added

- With Sine, the sidebar settings can also be changed from Sine's mod page
  (the gear button), not only from the sidebar's right-click menu. Keyboard
  shortcuts and settings export/import stay in the sidebar's own settings
  popup. Each setting is also its own `second-sidebar.*` preference in
  `about:config`. Restart the browser after updating for it to take effect.

## [1.2.3] - 2026-09-24

### Fixed

- With auto-hide on, moving the mouse over an open web panel showed the
  sidebar well before the pointer reached the window edge, and kept it shown
  after the pointer moved back onto the panel
  ([#10](https://github.com/sinazadeh/zen-second-sidebar-enhanced/issues/10)).

## [1.2.2] - 2026-09-24

### Fixed

- On Wayland, settings popups opened from a web panel low in the sidebar (or
  by right-clicking low on it) no longer run off the bottom of the screen:
  they open towards the side with more room and scroll to fit
  ([#6](https://github.com/sinazadeh/zen-second-sidebar-enhanced/issues/6)).
  `second-sidebar.fit-popups-to-window` turns this on (`true`) or off
  (`false`) on any platform.

## [1.2.0] - 2026-09-24

### Fixed

- Edit and settings popups are capped to the window height and scroll their
  contents, so the Save button stays visible when a web panel isn't pinned
  ([#6](https://github.com/sinazadeh/zen-second-sidebar-enhanced/issues/6)).
- Importing settings could be silently undone before the restart, because
  open windows kept saving their old settings (opening, moving or resizing a
  panel was enough). Saves are now paused in every window until the browser
  restarts, and the import offers to restart right away.
- Editing, moving or deleting a temporary web panel no longer throws errors
  in other browser windows.
- Editing a panel's CSS selector right after its URL no longer cancels the
  navigation to the new URL.
- A settings change made just before closing a window is no longer lost.
- On current Firefox, the hidden web panel window no longer retries a
  urlbar patch every 50 ms forever; the patch is skipped where Firefox no
  longer needs it and gives up after 30 seconds otherwise.
- Several windows starting at once (e.g. restoring a session) no longer
  race over the same temporary patched-module file.

### Added

- An unreadable settings or web panel data file is kept as a
  `*.corrupt-<timestamp>` copy (or a `.corrupt` pref) before defaults are
  used, instead of being overwritten on the next save.
- A browser update that breaks one of the addon's patches to Firefox code
  now logs a clear warning (with the browser version) in the Browser
  Console instead of failing silently.
- Settings import rejects files with missing or duplicate web panel ids or
  URLs, or from a newer, incompatible export format, before writing
  anything.
- Unit tests (`node --test`), a weekly check of the patches against current
  Firefox sources, a release workflow and a bug report form.

### Changed

- The "Sync upstream" workflow no longer pushes a branch or tries to open a
  PR when upstream has nothing new, skips runs while a sync PR is still
  open, and deletes its branch if the PR can't be opened.
- CI actions updated to their Node 24 versions; Prettier is pinned to the
  same version locally and in CI, and also checks JSON files.
- The default branch is now `main` (was `master`), so Sine installs with the
  plain `sinazadeh/zen-second-sidebar-enhanced`. Existing installs added as
  `.../tree/master` keep working.

## [1.1.0] - 2026-09-21

### Fixed

- A settings pref or data file that can't be parsed no longer stops the
  sidebar from loading; defaults are used instead.

## [1.0.0] - 2026-09-20

First versioned release of the fork. On top of
[aminought/firefox-second-sidebar](https://github.com/aminought/firefox-second-sidebar)
and the Zen fixes from
[Ezo-mas/zen-second-sidebar-fix](https://github.com/Ezo-mas/zen-second-sidebar-fix):

- Zen Browser layout support (vertical tabs, split view, workspaces,
  compact mode, both sidebar sides) alongside standard Firefox.
- Web panel settings: `Reload when address changes` and
  `Unload after inactivity`.
- Sidebar settings: `Export settings` / `Import settings`.
- Installation as a [Sine](https://github.com/CosmoCreeper/Sine) mod via
  `theme.json`, alongside fx-autoconfig.
- Windows GPU compositing fix for web panels rendering as a blank frame.
