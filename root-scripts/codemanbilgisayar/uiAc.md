# codemanbilgisayar.js — uiAc() (satır 4271)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](uiAc-2.md)

```javascript
// =====================================================================
//  ARAYUZU AC
// =====================================================================
function uiAc(c, p) {
    var l = lk(pName(p));
    rehbereEkle(p);
    kutuHazirla(p);
    var st = durumAl(p);
    var ek = str(getStr("pc_ekran_" + l)).split(",");
    if (ek.length === 2 && Number(ek[0]) > 0) st.ekran = [Number(ek[0]), Number(ek[1])];
    var pb = panelBoyut(st.ekran);
    st.W = pb[0]; st.H = pb[1];
    st.tbd = {}; st.tbs = {}; st.tbYaz = {};
    st.acik = true;
    st.token = uid("t");
    if (st.ovl === "modal" || st.ovl === "ek" || st.ovl === "ekbak") st.ovl = "";
    else st.ovl = "";
    if (st.app === "ayar" && st.ak === "posta") { var ay0 = ayarlarAl(p); st.imzaT = ay0.imza; st.otoT = ay0.otoMetin; }
    if (st.dsec) {
        var f = dosyaBul(dosyalarAl(p), st.dsec);
        if (f && (f.tur === "txt" || f.tur === "belge")) { if (!st.dtaslak || st.dtaslak.id !== f.id) st.dtaslak = { id: f.id, icerik: f.icerik }; }
        else st.dtaslak = null;
    }

    var ui = mappet.createUI(c, "pcHandler").background();
    try { ui.transition("zoom", 200); } catch (e0) {}
    KOMP = {};
    for (var i = 0; i < KATMANLAR.length; i++) {
        var g = ui.graphics().id(KATMANLAR[i]);
        g.rxy(0.5, 0.5).wh(st.W, st.H).anchor(0.5);
        KOMP[KATMANLAR[i]] = g;
    }
    var tik = ui.click().id("pc_tik");
    tik.rxy(0, 0).rwh(1, 1);
    try { tik.updateDelay(0); } catch (e1) {}
    var ay = ayarlarAl(p);
    var yaziRenk = TEMALAR[ay.tema].yazi & 0xffffff;
    for (var id in TB) {
        if (!TB.hasOwnProperty(id)) continue;
        var v = tbDeger(st, id);
        var tb = TB[id].alan ? ui.textarea(v) : ui.textbox(v);
        tb.id(id);
        try { tb.noBackground(); } catch (e2) {}
```
