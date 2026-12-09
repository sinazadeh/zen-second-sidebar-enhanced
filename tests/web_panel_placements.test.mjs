import assert from "node:assert/strict";
import { test } from "node:test";
import { restoreWebPanelPlacements } from "../src/second_sidebar/controllers/web_panel_placements.mjs";
import { CustomizableUIWrapper } from "../src/second_sidebar/wrappers/customizable_ui.mjs";

const area = "sb2-main";
const plus = "new-web-panel";
const panels = Array.from({ length: 4 }, (_, i) => ({
  uuid: `00000000-0000-4000-8000-00000000000${i}`,
}));
const ids = panels.map((p) => p.uuid);

function toolbar(t, sidebar, navbar = []) {
  const areas = { [area]: sidebar, "nav-bar": navbar };
  t.mock.method(CustomizableUIWrapper, "getSavedPlacementOfWidget", (id) => {
    for (const [area, widgets] of Object.entries(areas)) {
      const position = widgets.indexOf(id);
      if (position >= 0) return { area, position };
    }
    return null;
  });
  return t.mock.method(
    CustomizableUIWrapper,
    "addWidgetToArea",
    (id, area, at) => {
      areas[area].splice(at ?? areas[area].length, 0, id);
    },
  );
}

for (const side of ["before", "after"]) {
  test(`restores missing buttons ${side} + in backup order, once`, (t) => {
    const sidebar = [plus];
    const add = toolbar(t, sidebar);
    restoreWebPanelPlacements(panels, area, side);
    restoreWebPanelPlacements(panels, area, side);
    assert.deepEqual(
      sidebar,
      side === "before" ? [...ids, plus] : [plus, ...ids],
    );
    assert.equal(add.mock.callCount(), panels.length);
  });
}

test("existing placements anchor missing buttons and keep other widgets in place", (t) => {
  const sidebar = ["spacer", ids[1], plus];
  const navbar = [ids[2]];
  toolbar(t, sidebar, navbar);
  restoreWebPanelPlacements(panels, area, "after");
  assert.deepEqual(sidebar, ["spacer", ids[0], ids[1], ids[3], plus]);
  assert.deepEqual(navbar, [ids[2]]);
});

test("a different local order preserves the order of each group", (t) => {
  const sidebar = [ids[2], ids[1], plus];
  toolbar(t, sidebar);
  restoreWebPanelPlacements(panels, area, "before");
  assert.deepEqual(sidebar, [ids[2], ids[0], ids[1], ids[3], plus]);
});

test("with + elsewhere, appends to the sidebar and ignores non-panel widget IDs", (t) => {
  const sidebar = ["spacer"];
  toolbar(t, sidebar, [plus]);
  restoreWebPanelPlacements(
    [...panels, { uuid: "home-button" }],
    area,
    "after",
  );
  assert.deepEqual(sidebar, ["spacer", ...ids]);
});
