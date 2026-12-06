# codemanmarket.js — marketMenusuAc() (satır 251)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ARAYUZ
// =====================================================================
function marketMenusuAc(c, p) {
    var oyuncu = ad(p);
    if (!(SECIM[oyuncu] >= 0 && SECIM[oyuncu] < MARKET_CFG.slotSayisi)) SECIM[oyuncu] = 0;
    DURUM[oyuncu] = "";
    var veri = veriOku(c);
    GORULEN[oyuncu] = imza(veri.slotlar[SECIM[oyuncu]]);

    var ui = mappet.createUI(c, "marketHandler").background();
    try { ui.transition("fade", 160); } catch (eT) {}

    cizArka(konum(ui.graphics().id("km_bg"), 0, 0, W, H));
    cizUst(konum(ui.graphics().id("km_ust"), 0, 0, W, H), p);
    cizDetay(konum(ui.graphics().id("km_detay"), 0, 0, W, H), p, veri);
    cizDurum(konum(ui.graphics().id("km_durum"), 0, 0, W, H), p);

    var on = ui.item(mappet.createItem("minecraft:stone")).id("km_item");
    on.enabled(false);
    konum(on, 228, 56, 24, 24);
    onizleme(on, veri.slotlar[SECIM[oyuncu]]);

    for (var i = 0; i < SLOT.length; i++) {
        var r = SLOT[i], b = ui.button("").id("km_s" + i);
        konum(b, r.x, r.y, r.w, r.h);
        b.hover("pulse");
        slotButonu(b, veri.slotlar[i], i === SECIM[oyuncu]);
    }

    var ba = ui.button("").id("km_al");
    konum(ba, B_AL.x, B_AL.y, B_AL.w, B_AL.h);
    ba.hover("pulse").click("pulse");
    alButonu(ba, p, veri);

    konum(ui.icon("close").id("km_kapat"), W - 21, 9, 16, 16);
    p.openUI(ui, true);
}
```
