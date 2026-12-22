# asdasdasdad.js — ekranPanel() (satır 852)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranPanel-2.md)

```javascript
function ekranPanel(B) {
    var c = B.c, p = B.p, st = PS(p);
    var kat = aktifKat(p);
    var y = yogunluk(p);
    var herkes = Number(st.getNumber("kr_herkes")) === 1;
    var oyuncuAd = secilenOyuncu(c, p);

    var yakinMod = Number(st.getNumber("kr_yakin")) === 1;
    var adlar = hedefListesiFiltreli(c, p);
    var vals = [];
    for (var i = 0; i < adlar.length; i++) {
        var ad2 = adlar[i];
        var oy2 = oyuncuBul(c, ad2);
        var yakin2 = oy2 !== null && lc(ad2) !== lc(p.getName()) && yakinMi(oy2, p, 20);
        var etiket2 = (!yakinMod && yakin2 ? "★ " : "") + ad2 + (lc(ad2) === lc(p.getName()) ? " (sen)" : "");
        vals.push(etiket2);
    }

    kart(B, 8, 36, 150, 208, "OYUNCULAR (" + adlar.length + ")", C_CYAN);
    secimListe(B, "q_oyuncu", vals, 12, 52, 142, 170);
    dugme(B, "Yenile", "a_yenile", 12, 226, 58, 16, C_DUGME, "Oyuncu listesini günceller");
    dugme(B, yakinMod ? "Yakın:20 ✓" : "Yakın:20", "a_yakin", 74, 226, 80, 16, yakinMod ? C_KIRMIZI : C_DUGME, "Sadece 20 blok yakındakiler");

    var x = 164;
    for (var k = 0; k < KATEGORILER.length; k++) {
        var w = 12 + KATEGORILER[k][1].length * 4.5; // biraz daralttık ki sığsın
        dugme(B, KATEGORILER[k][1], "kat_" + KATEGORILER[k][0], x, 34, w, 16, kat === KATEGORILER[k][0] ? C_KAN : C_DUGME);
        x += w + 3;
    }

    var el = katEfektleri(kat);
    var ev = [];
    for (var j = 0; j < el.length; j++) ev.push("#" + el[j].id + " " + el[j].ad);

    kart(B, 164, 54, 142, 120, "EFEKTLER", C_TURUNCU);
    secimListe(B, "q_efekt", ev, 168, 68, 134, 102);
```
