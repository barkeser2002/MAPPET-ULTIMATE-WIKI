# codemankasilma.js — kaynakMenusuAc() (satır 159)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ARAYUZ
// =====================================================================
function kaynakMenusuAc(c, p) {
    var ui = mappet.createUI(c, "kaynakHandler").background();
    try { ui.transition("fade", 160); } catch (eT) {}
 
    cizArka(konum(ui.graphics().id("kk_bg"), 0, 0, W, H), p);
    cizDinamik(konum(ui.graphics().id("kk_dyn"), 0, 0, W, H), p);
 
    for (var i = 0; i < KAYNAK_CFG.paketler.length; i++) {
        var pk = KAYNAK_CFG.paketler[i], it = null;
        try { it = mappet.createItem(pk.id, pk.adet, pk.meta || 0); } catch (e1) {}
        if (!it) continue;
        var comp = ui.item(it);
        comp.enabled(false);
        konum(comp, 16, 56 + i * 26, 20, 20);
    }
 
    var b = ui.button("").id("kk_al");
    konum(b, B_AL.x, B_AL.y, B_AL.w, B_AL.h);
    b.hover("pulse").click("pulse");
    butonAyarla(b, p);
 
    konum(ui.icon("close").id("kk_kapat"), W - 21, 9, 16, 16);
 
    p.openUI(ui, true);
    if (kalanSn(p) > 0) geriSayimBaslat(c, p);
}
```
