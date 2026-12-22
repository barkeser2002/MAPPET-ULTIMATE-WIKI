# skull.js — render() (satır 789)

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](render-2.md)

```javascript
function render(c, p, tab)
{
    var ui = mappet.createUI(c, "skHandler").background();
    var on = isOn(p), name = nm(p);
    var L = jget("sk.loop." + name);

    ui.paused(false);

    drawBase(layer(ui, "sk_bg"), tab);

    // sekmeler
    var tabs = [["G\u00dc\u00c7", 14], ["AYARLAR", 106], ["EFEKTLER", 198]];

    for (var i = 0; i < 3; i++)
    {
        var active = (i === tab);

        btn(ui, "sk_tab" + i, active ? "\u00a7e\u00a7l\u203a " + tabs[i][0] + " \u2039" : "\u00a77" + tabs[i][0], tabs[i][1], 58, 88, 24, active ? 0x8a6a00 : 0x23232d);
    }

    if (tab === 0)
    {
        drawDyn(layer(ui, "sk_dyn"), p, L);

        btn(ui, "sk_on", "\u00a7e\u00a7lG\u00fcc\u00fc Aktif Et", 30, 132, 240, 26, 0x8a6a00, !on);
        btn(ui, "sk_off", "\u00a7c\u00a7lG\u00fcc\u00fc Kapat", 30, 164, 240, 26, 0x4a1010, on);
        btn(ui, "sk_salvo", "\u00a7d\u00a7lK\u0131z\u0131l Salvo \u00a77(b\u00fcy\u00fck \u0131\u015f\u0131n)", 30, 196, 240, 22, 0x3a1a4a, on);
    }
    else if (tab === 1)
    {
        pad(ui, "sk_range", 30, 108, 240, 8, 45, cfg(p, "range"), 1, true);
        pad(ui, "sk_dmg", 30, 146, 240, 0, 10, cfg(p, "dmg"), 0.5, false);
```
