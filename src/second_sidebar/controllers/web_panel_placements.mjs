import { CustomizableUIWrapper } from "../wrappers/customizable_ui.mjs";

// Panel buttons use crypto.randomUUID(). A backup must not place arbitrary
// Firefox widgets (e.g. a built-in button currently in the palette).
const PANEL_UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * Restore the missing toolbar placements in backup order. Existing placements
 * in any area belong to the user, including ones for widgets that will only
 * be registered when the browser restarts.
 *
 * @param {Array<{uuid: string}>} panels persistent panels from the backup
 * @param {string} area the second sidebar's toolbar
 * @param {string} newPanelPosition "before" or "after" the + button
 */
export function restoreWebPanelPlacements(panels, area, newPanelPosition) {
  const ids = panels
    .map((panel) => panel.uuid)
    .filter((id) => PANEL_UUID.test(id));
  const placementOf = (id) =>
    CustomizableUIWrapper.getSavedPlacementOfWidget(id);
  const firstPlaced = ids
    .map(placementOf)
    .find((placement) => placement?.area === area);
  const plus = placementOf("new-web-panel");
  let insertAt = firstPlaced?.position;
  if (insertAt === undefined && plus?.area === area) {
    insertAt = plus.position + (newPanelPosition === "after" ? 1 : 0);
  }

  for (const id of ids) {
    // Earlier insertions may have shifted this widget since the first lookup.
    const placement = placementOf(id);
    if (placement) {
      if (placement.area === area) {
        // If this profile reordered its buttons, keep the missing ones in
        // backup order without moving the existing ones.
        insertAt = Math.max(insertAt, placement.position + 1);
      }
    } else {
      // Without a sidebar anchor, undefined appends to the toolbar.
      CustomizableUIWrapper.addWidgetToArea(id, area, insertAt);
      if (insertAt !== undefined) insertAt++;
    }
  }
}
