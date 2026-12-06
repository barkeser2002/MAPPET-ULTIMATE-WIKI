# codemanmorph.js — cizDinamik() (satır 160)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizDinamik(g, t) {
    var kadin = t.cinsiyet === "kadin", ana = kadin ? RENK.kadin : RENK.acikKirmizi;
    var ok = skinURLGecerli(t.skin), aci = ACI_AYARLARI[t.aci];
 
    // sol bilgi kutusu
    cerceve(g, 14, 82, 184, 88, RENK.cizgi, RENK.kart2);
    kutu(g, 14, 82, 2, 88, ana);
    yaz(g, "BEDEN:", 22, 88, RENK.silik);
    yaz(g, cinsiyetYazi(t.cinsiyet) + (kadin ? " (alex)" : " (fred)"), 70, 88, ana);
    yaz(g, "SKIN:", 22, 100, RENK.silik);
    yaz(g, ok ? "Link hazir" : "Zorunlu link!", 70, 100, ok ? RENK.yesil : RENK.hata);
    yaz(g, "Skinin yok mu?", 22, 116, RENK.acikKirmizi);
    yaz(g, "Indirdigin skini siteye at:", 22, 128, RENK.soluk);
    yaz(g, kirp(CONFIG.yuklemeUrl, 170), 22, 140, RENK.yesil);
    yaz(g, "Linki asagiya yapistir.", 22, 152, RENK.soluk);
 
    // onizleme arka plani
    var o = L.onizle;
    g.gradient(o.x, o.y, o.w, o.h, kadin ? 0xff380b1a : 0xff29070a, 0xff060102);
    koseler(g, o.x, o.y, o.w, o.h, ana);
    yaz(g, "BAKIS: " + aci.ad, o.x + 6, o.y + 5, RENK.soluk);
 
    // skin kutusu cercevesi
    var s = L.skin;
    cerceve(g, s.x - 2, s.y - 1, s.w + 4, s.h + 2, ok ? RENK.cizgi : RENK.hata, RENK.kart3);
 
    // durum satiri
    var d = t.durum || "Bedenini sec, skin linkini yapistir ve MUHURLE'ye bas.";
    var dr = t.durum ? (t.durum.indexOf("HATA") === 0 ? RENK.hata : RENK.yesil) : RENK.silik;
    kutu(g, 8, 212, 400, 14, RENK.kart);
    kutu(g, 8, 212, 3, 14, dr);
    yaz(g, kirp(d, 388), 15, 215, dr);
}
```
