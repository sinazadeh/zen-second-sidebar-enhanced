import {
  SIDEBAR_SETTING_VALUES,
  isValidSidebarSettingValue,
} from "./sidebar_validation.mjs";

import { SidebarSettings } from "./sidebar_settings.mjs";
import { WebPanelSettings } from "./web_panel_settings.mjs";
import { WebPanelsSettings } from "./web_panels_settings.mjs";
import { isUnavailableExtensionPanel } from "../utils/extension_panels.mjs";

// Bump when the exported shape changes in a way old exports can't just be
// read as (a field renamed or repurposed, not just a new optional field -
// those already default fine via the settings classes' own constructors).
// 2: a web panel's `mobile` flag became `userAgent`; WebPanelSettings still
// reads `mobile` from version 1 files.
// 3: either part, `sidebarSettings` or `webPanels`, may be left out. A file
// with both is still written as version 2, which older versions can read.
export const EXPORT_VERSION = 3;
const FULL_EXPORT_VERSION = 2;

/**
 * Builds the settings export file's contents: the sidebar settings, every
 * web panel's settings (not their per-panel state, e.g. lastUrl - see
 * .claude/skills/sb2-settings/SKILL.md on keeping those distinct), or both.
 *
 * @param {SidebarSettings?} sidebarSettings null to leave them out
 * @param {WebPanelsSettings?} webPanelsSettings null to leave them out;
 *   exported in the order of their panels
 * @returns {object}
 */
export function buildSettingsExport(sidebarSettings, webPanelsSettings) {
  return {
    version:
      sidebarSettings && webPanelsSettings
        ? FULL_EXPORT_VERSION
        : EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    ...(sidebarSettings && { sidebarSettings: sidebarSettings.toObject() }),
    ...(webPanelsSettings && {
      webPanels: webPanelsSettings.persistentWebPanels.map((webPanel) =>
        webPanel.toObject(),
      ),
    }),
  };
}

/**
 * Validates a parsed settings export and turns it back into settings
 * objects. Throws an Error describing the first problem found, so a broken
 * or foreign file is rejected before anything is written. A setting with a
 * value of the wrong type (or one the sidebar doesn't offer) gets its
 * default instead, and is listed in `invalidSettings`.
 *
 * @param {*} data
 * @param {SidebarSettings?} [sidebarSettingsInEffect] For a file without
 *   sidebar settings: the ones its web panels will be used with, whose
 *   position and floating offset give the panels' defaults.
 * @returns {{sidebarSettings: SidebarSettings?, webPanelsSettings: WebPanelsSettings?, invalidSettings: string[], skippedExtensionPanels: number}}
 *   null for a part the file leaves out or whose panels were all skipped
 */
export function parseSettingsExport(data, sidebarSettingsInEffect = null) {
  const hasSidebarSettings = isPlainObject(data) && "sidebarSettings" in data;
  const hasWebPanels = isPlainObject(data) && "webPanels" in data;
  if (
    !(hasSidebarSettings || hasWebPanels) ||
    (hasSidebarSettings && !isPlainObject(data.sidebarSettings)) ||
    (hasWebPanels && !Array.isArray(data.webPanels))
  ) {
    throw new Error("file does not look like a Second Sidebar settings export");
  }
  if (typeof data.version === "number" && data.version > EXPORT_VERSION) {
    throw new Error(
      `export format version ${data.version} is newer than this version of Second Sidebar supports (${EXPORT_VERSION})`,
    );
  }

  const invalidSettings = [];
  const sidebarSettings = hasSidebarSettings
    ? new SidebarSettings(
        validSidebarSettings(data.sidebarSettings, invalidSettings),
      )
    : null;
  const panels = hasWebPanels
    ? parseWebPanels(
        data.webPanels,
        sidebarSettings ?? sidebarSettingsInEffect ?? new SidebarSettings({}),
        invalidSettings,
      )
    : { webPanelsSettings: null, skippedExtensionPanels: 0 };
  return { sidebarSettings, ...panels, invalidSettings };
}

/**
 * @param {Array} webPanels an export's `webPanels`
 * @param {SidebarSettings} sidebarSettings the ones they'll be used with
 * @param {string[]} invalidSettings
 * @returns {{webPanelsSettings: WebPanelsSettings?, skippedExtensionPanels: number}}
 */
function parseWebPanels(webPanels, sidebarSettings, invalidSettings) {
  const uuids = new Set();
  webPanels.forEach((webPanel, index) => {
    const name = `web panel #${index + 1}`;
    if (!isPlainObject(webPanel)) {
      throw new Error(`${name} is not an object`);
    }
    if (typeof webPanel.uuid !== "string" || !webPanel.uuid) {
      throw new Error(`${name} has no uuid`);
    }
    if (typeof webPanel.url !== "string" || !webPanel.url) {
      throw new Error(`${name} has no url`);
    }
    if (uuids.has(webPanel.uuid)) {
      throw new Error(`${name} repeats uuid ${webPanel.uuid}`);
    }
    uuids.add(webPanel.uuid);
  });

  const { position } = sidebarSettings;
  const defaultFloatingOffsetCSS = `var(--space-${sidebarSettings.defaultFloatingOffset})`;
  const defaults = new WebPanelSettings(
    position,
    defaultFloatingOffsetCSS,
    "",
    "",
  );
  const available = [];
  let skippedExtensionPanels = 0;
  for (const [index, webPanel] of webPanels.entries()) {
    if (isUnavailableExtensionPanel(webPanel.url)) {
      skippedExtensionPanels++;
      continue;
    }
    available.push(
      WebPanelSettings.fromObject(
        position,
        defaultFloatingOffsetCSS,
        validWebPanelSettings(
          webPanel,
          defaults,
          `web panel #${index + 1}`,
          invalidSettings,
        ),
      ),
    );
  }
  const settings = new WebPanelsSettings(available);
  // An explicitly empty backup can clear the panel list. A backup that
  // became empty because this profile lacks the extensions should leave it alone.
  const allSkipped =
    skippedExtensionPanels > 0 && !settings.persistentWebPanels.length;
  return {
    webPanelsSettings: allSkipped ? null : settings,
    skippedExtensionPanels,
  };
}

/**
 * The sidebar settings in `object` the sidebar can use; the rest are listed
 * in `invalid`.
 *
 * @param {object} object
 * @param {string[]} invalid
 * @returns {object}
 */
function validSidebarSettings(object, invalid) {
  const valid = validFields(object, new SidebarSettings({}), "", invalid);
  // String enums (Position, Width...) must be one of their offered values.
  for (const field of Object.keys(SIDEBAR_SETTING_VALUES)) {
    if (field in valid && !isValidSidebarSettingValue(field, valid[field])) {
      delete valid[field];
      invalid.push(field);
    }
  }
  return valid;
}

/**
 * @param {object} object
 * @param {WebPanelSettings} defaults
 * @param {string} name
 * @param {string[]} invalid
 * @returns {object}
 */
function validWebPanelSettings(object, defaults, name, invalid) {
  const valid = validFields(object, defaults, `${name}: `, invalid);
  for (const key of ["floatingGeometry", "pinnedGeometry"]) {
    if (key in valid) {
      valid[key] = validFields(
        valid[key],
        defaults[key],
        `${name}: ${key}.`,
        invalid,
      );
    }
  }
  return valid;
}

/**
 * A copy of `object` without the fields whose value isn't of the type
 * `defaults` has for them, which are listed in `invalid` (with `prefix`).
 * A number saved as a string, as older versions did for some, becomes a
 * number. A null is dropped quietly, and fields `defaults` doesn't have are
 * kept for the settings class (e.g. a web panel's old `mobile`).
 *
 * @param {object} object
 * @param {object} defaults
 * @param {string} prefix
 * @param {string[]} invalid
 * @returns {object}
 */
function validFields(object, defaults, prefix, invalid) {
  const valid = { ...object };
  for (const [key, defaultValue] of Object.entries(defaults)) {
    if (!(key in valid)) continue;
    if (valid[key] === null) {
      delete valid[key];
      continue;
    }
    const value = toTypeOf(valid[key], defaultValue);
    if (value === undefined) {
      delete valid[key];
      invalid.push(`${prefix}${key}`);
    } else {
      valid[key] = value;
    }
  }
  return valid;
}

/**
 * @param {*} value
 * @param {*} defaultValue
 * @returns {*} undefined if `value` can't stand in for `defaultValue`
 */
function toTypeOf(value, defaultValue) {
  if (Array.isArray(defaultValue)) {
    // Only lists of strings so far (a web panel's spaces).
    return Array.isArray(value) &&
      value.every((item) => typeof item === "string")
      ? value
      : undefined;
  }
  switch (typeof defaultValue) {
    case "number": {
      const number =
        typeof value === "string" && value.trim() !== ""
          ? Number(value)
          : value;
      return Number.isFinite(number) ? number : undefined;
    }
    case "boolean":
    case "string":
      return typeof value === typeof defaultValue ? value : undefined;
    case "object":
      return isPlainObject(value) ? value : undefined;
    default:
      return value;
  }
}

/**
 * @param {*} value
 * @returns {boolean}
 */
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
