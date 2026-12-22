# zihingucu.js — render() (satır 1765)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](render-2.md)

```javascript
function render(c, p, tab)
{
    var ui = mappet.createUI(c, "mzHandler").background();
    var name = nm(p), L = jget("mz.loop." + name);
    var sel = String(mappet.get("mz.sel." + name) || "");

    ui.paused(false);
    mappet.set("mz.tab." + name, tab);

    drawBase(layer(ui, "mz_bg"), tab);

    var tabs = [["ZIHIN", 14], ["SESS\u0130Z", 84], ["KALKAN", 154], ["AYAR", 224]];

    for (var i = 0; i < 4; i++)
    {
        var active = (i === tab);

        btn(ui, "mz_tab" + i, active ? "\u00a7d\u00a7l\u203a " + tabs[i][0] + " \u2039" : "\u00a77" + tabs[i][0], tabs[i][1], 58, 64, 24, active ? 0x4a2a8a : 0x1a1530);
    }

    var names = playerNames(c, p);
    var reading = !!(L && L.read);

    drawDyn(layer(ui, "mz_dyn"), c, p, L);

    if (tab === 0)
    {
        ui.click().id("mz_radar").rx(0.5, RX - PW / 2).ry(0.5, RY - PH / 2).wh(RS, RS);

        btn(ui, "mz_read", "\u00a7d\u00a7lSe\u00e7ili Oku", 16, 238, 132, 22, 0x5a2d91, true);
        btn(ui, "mz_aim", "\u00a7fBakt\u0131\u011f\u0131m\u0131 Oku", 152, 238, 132, 22, 0x3a2470, true);
        btn(ui, "mz_stop", "\u00a77Okumay\u0131 Bitir", 16, 262, 268, 16, 0x2a2540, reading);
    }
    else if (tab === 1)
    {
        plist(ui, "mz_list", names, sel, 30, 112, 240, 32);

        var tb = ui.textbox("", MSG_MAX);

        tb.id("mz_text");
        tb.rx(0.5, 30 - PW / 2);
        tb.ry(0.5, 148 - PH / 2);
        tb.wh(240, 18);

        btn(ui, "mz_send", "\u00a7d\u00a7lZihinden F\u0131s\u0131lda", 30, 170, 240, 22, 0x5a2d91, true);
        btn(ui, "mz_all", "\u00a7fG\u00fcvenilirlere Yay", 30, 196, 118, 18, 0x3a2470, true);

        var lastFrom = String(mappet.get("mz.last." + name) || "");
```
