# codemanmorph.js — karakterMenuAc() (satır 216)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  MENU
// =====================================================================
function karakterMenuAc(c, p, zorunlu) {
    var t = taslakAl(p);
    t.zorunlu = !!zorunlu;
    t.durum = zorunlu ? "Devam etmek icin bir beden ve skin secip muhurlemelisin." : "";
 
    var ui = mappet.createUI(c, "menuHandler").background();
    if (zorunlu) ui.notClosable();
    try { ui.transition("zoom", 200); } catch (eT) {}
 
    cizArka(tam(ui.graphics().id("cm_bg")), p);
    cizDinamik(tam(ui.graphics().id("cm_dyn")), t);
 
    var on = ui.morph(skinMorph(t.skin, t.cinsiyet), false).id("char_preview");
    konum(on, { x: L.onizle.x + 2, y: L.onizle.y + 14, w: L.onizle.w - 4, h: L.onizle.h - 16 });
    onizlemeAyarla(on, t);
 
    var tb = ui.textbox(t.skin, CONFIG.skinMax).id("tb_skin");
    konum(tb, L.skin);
    tb.noBackground();
    tb.tooltip("Ornek: " + CONFIG.yuklemeUrl + "...png");
 
    var bt = {};
    bt.btn_erkek = konum(ui.button("ERKEK").id("btn_erkek"), L.erkek).hover("pulse").click("pulse");
    bt.btn_kadin = konum(ui.button("KADIN").id("btn_kadin"), L.kadin).hover("pulse").click("pulse");
    bt.btn_aci = konum(ui.button("ACI").id("btn_aci"), L.aci).click("pulse");
    bt.btn_aci.background(rgb(RENK.kart2));
    bt.btn_onizle = konum(ui.button("BAK / YENILE").id("btn_onizle"), L.bak).click("pulse");
    bt.btn_onizle.background(rgb(RENK.kart2));
    bt.btn_olustur = konum(ui.button("MUHURLE").id("btn_olustur"), L.muhur).hover("pulse").click("pulse");
    bt.btn_olustur.keybind(28, "btn_olustur", "Muhurle"); // Enter
    butonlariAyarla({ get: function (id) { return bt[id] || null; } }, t);
 
    if (!zorunlu) konum(ui.icon("close").id("btn_kapat"), { x: W - 21, y: 9, w: 16, h: 16 });
 
    p.openUI(ui, true);
}
```
