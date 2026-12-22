# amasyalikoordinat.js — openMenu() (satır 245)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](openMenu-2.md)

```javascript
// ---------------------------------------------------------------------
//  GUI
// ---------------------------------------------------------------------
function openMenu(c) {
    var p = c.getSubject();
    var st = p.getStates();
    var filter = str(st, K_FILTER);
    var list = visiblePlayers(c, p, filter);
    var rows = Math.max(1, Math.min(5, CFG.ROWS));
    var pages = Math.max(1, Math.ceil(list.length / rows));
    var page = Math.max(0, Math.min(pages - 1, num(st, K_PAGE, 0)));
    var sel = str(st, K_SEL);

    st.setNumber(K_PAGE, page);

    // Seçili kişi artık listede/çevrimiçi değilse seçimi temizle
    if (sel !== "" && !c.getServer().isOnline(sel)) {
        sel = "";
        st.setString(K_SEL, "");
    }

    var ui = mappet.createUI(c, "handleMenu").background();

    // --- Panel ---
    var g = ui.graphics();
    place(g, 0, 0, PANEL_W, PANEL_H);
    g.rect(0, 0, PANEL_W, PANEL_H, C_LINE);
    g.rect(2, 2, PANEL_W - 4, PANEL_H - 4, C_PANEL);
    g.gradient(2, 2, PANEL_W - 4, 44, C_HEAD_A, C_HEAD_B);
    g.rect(16, 66, PANEL_W - 32, 1, C_LINE);
    pixelArt(g, CROSSHAIR, C_ACC, 18, 13, 2);
    pixelArt(g, CROSSHAIR, C_ACC, PANEL_W - 18 - 22, 13, 2);

    // --- Başlık ---
    lbl(ui, "§c§lEXPOSING", 0, -128, 200, 20);
    lbl(ui, "§7Koordinat Bul - mesafe fark etmez", 0, -112, 220, 12, 0xB9A9A9);

    // --- Arama ---
    var tb = ui.textbox(filter, 16);
    tb.id("txtFilter");
    place(tb, -30, -88, 190, 18);
    tb.tooltip("Oyuncu adına göre ara", 0);

    btn(ui, "Ara", "btnSearch", 97, -88, 56, 18, 0x6B1F1F, "Aramayı uygula (boş bırakırsan filtre kalkar)");
```
