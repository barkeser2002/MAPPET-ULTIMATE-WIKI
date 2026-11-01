# Darklord.js — openBloodSpreadMenu() (satır 947)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openBloodSpreadMenu-2.md)

```javascript
function openBloodSpreadMenu(c, p)
{
    var states = p.getStates();
    var mode = "temporary";
    var blockId = BLOOD_SPREAD_DEFAULT_BLOCK;
    var radius = "5";
    var duration = "30";

    try { mode = String(states.getString(BLOOD_SPREAD_MODE_KEY) || "temporary"); } catch (e1) {}
    try { blockId = String(states.getString(BLOOD_SPREAD_BLOCK_KEY) || BLOOD_SPREAD_DEFAULT_BLOCK); } catch (e2) {}
    try { radius = String(states.getString(BLOOD_SPREAD_RADIUS_KEY) || "5"); } catch (e3) {}
    try { duration = String(states.getString(BLOOD_SPREAD_DURATION_KEY) || "30"); } catch (e4) {}

    var permanent = mode === "permanent";

    var ui = mappet.createUI(c, "handler").background();
    var panel = ui.graphics().id("darkblood_spread_panel");
    var click = ui.click().id("click");

    panel.rxy(0.5, 0.5).wh(SPREAD_W, SPREAD_H).anchor(0.5);
    click.rxy(0.5, 0.5).wh(SPREAD_W, SPREAD_H).anchor(0.5).updateDelay(0);

    states.setString(UI_MODE_KEY, "blood_spread");

    panel.rect(0, 0, SPREAD_W, SPREAD_H, C_BG);
    panel.rect(0, 0, SPREAD_W, 28, C_HEAD);
    panel.rect(0, 28, SPREAD_W, 1, C_LINE);
    panel.text("KAN YAYILIMI", 12, 8, C_RED, 0.0, 0.0);
    drawUiButton(panel, 400, 5, 18, 18, "X", C_TEXT, C_BUTTON_DARK);

    panel.text("Block ID", 22, 45, C_MUTED, 0.0, 0.0);
    ui.textbox(blockId, 80).id("db_spread_block")
        .rx(0.5, -SPREAD_W / 2 + 22).ry(0.5, -SPREAD_H / 2 + 60).wh(386, 22).anchor(0, 0)
        .tooltip("Ornek: minecraft:coal_block", 1);

    panel.text("Yaricap", 22, 91, C_MUTED, 0.0, 0.0);
    ui.textbox(radius, 10).id("db_spread_radius")
```
