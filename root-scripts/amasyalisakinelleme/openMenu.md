# amasyalisakinelleme.js — openMenu() (satır 176)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function openMenu(c) {
    var p = c.getSubject();
    var st = p.getStates();
    var on = isOn(p);
    var tab = String(st.getString(K_TAB));

    if (tab !== "set") {
        tab = "main";
    }

    var ui = mappet.createUI(c, "handleMenu").background();

    // --- Panel çizimi ---
    var g = ui.graphics();
    place(g, 0, 0, PANEL_W, PANEL_H);
    g.rect(0, 0, PANEL_W, PANEL_H, C_LINE);
    g.rect(2, 2, PANEL_W - 4, PANEL_H - 4, C_PANEL);
    g.gradient(2, 2, PANEL_W - 4, 44, C_HEAD_A, C_HEAD_B);
    g.rect(16, 74, PANEL_W - 32, 1, C_LINE);
    eyeArt(g, 20, 16, 2);
    eyeArt(g, PANEL_W - 20 - 26, 16, 2);

    // --- Başlık ---
    lbl(ui, "§e§lSARI GÖZLER", 0, -122, 200, 20);
    lbl(ui, "§7Baktığın her canlıyı felç et", 0, -106, 200, 12, 0x9FB4C7);

    // --- Sekmeler ---
    btn(ui, tab === "main" ? "§e§l» GÜÇ «" : "§7GÜÇ", "tabMain", -68, -82, 130, 18, tab === "main" ? 0x6B5200 : 0x23232B);
    btn(ui, tab === "set" ? "§e§l» AYARLAR «" : "§7AYARLAR", "tabSet", 68, -82, 130, 18, tab === "set" ? 0x6B5200 : 0x23232B);

    if (tab === "main") {
        buildMainTab(c, ui, p, on);
    } else {
        buildSettingsTab(ui, p);
    }

    // --- Durum mesajı + kapat ---
    var msg = String(st.getString(K_MSG));

    if (msg === "null" || msg === "undefined") {
        msg = "";
    }
    st.setString(K_MSG, "");

    var lm = lbl(ui, msg, 0, 114, 280, 12);
    lm.id("lblMsg");

    btn(ui, "§7Kapat", "btnClose", 0, 130, 110, 16, 0x23232B);

    p.openUI(ui, true);
}
```
