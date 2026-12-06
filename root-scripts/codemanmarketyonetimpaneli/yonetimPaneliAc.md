# codemanmarketyonetimpaneli.js — yonetimPaneliAc() (satır 223)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ARAYUZ
// =====================================================================
function yonetimPaneliAc(c, p) {
    var oyuncu = ad(p);
    if (!(SECIM[oyuncu] >= 0 && SECIM[oyuncu] < PANEL_CFG.slotSayisi)) SECIM[oyuncu] = 0;
    DURUM[oyuncu] = "";
    var veri = veriOku(c);

    var ui = mappet.createUI(c, "yonetimHandler").background();
    try { ui.transition("fade", 160); } catch (eT) {}

    cizArka(konum(ui.graphics().id("ky_bg"), 0, 0, W, H), p);
    cizDetay(konum(ui.graphics().id("ky_detay"), 0, 0, W, H), p, veri);
    cizDurum(konum(ui.graphics().id("ky_durum"), 0, 0, W, H), p);

    var on = ui.item(mappet.createItem("minecraft:stone")).id("ky_item");
    on.enabled(false);
    konum(on, 228, 56, 24, 24);
    onizleme(on, veri.slotlar[SECIM[oyuncu]]);

    for (var i = 0; i < SLOT.length; i++) {
        var r = SLOT[i], b = ui.button("").id("ky_s" + i);
        konum(b, r.x, r.y, r.w, r.h);
        b.hover("pulse");
        slotButonu(b, veri.slotlar[i], i === SECIM[oyuncu]);
    }
    for (var k = 0; k < BTN.length; k++) {
        var d = BTN[k], bb = ui.button(d.et).id(d.id);
        konum(bb, d.x, d.y, d.w, d.h);
        bb.background(d.arka);
        bb.color(rgb(TEMA.beyaz));
        bb.click("pulse");
    }
    konum(ui.icon("close").id("ky_kapat"), W - 21, 9, 16, 16);
    p.openUI(ui, true);
}
```
