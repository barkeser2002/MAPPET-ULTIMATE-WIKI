# codemanbilgisayar.js — cizHaber() (satır 2743)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizHaber-2.md)

```javascript
function cizHaber(A, p, st, L, t) {
    var x0 = L.cx, y0 = L.cy, W = L.cw, H = L.ch;
    var NW = clamp(R(W * 0.2), 84, 118);
    var arr = haberleriAl();
    var okunan = okunanHaberler(p), om = {};
    for (var o = 0; o < okunan.length; o++) om[okunan[o]] = 1;
    A.yr(x0, y0, NW, H, t.pan2);
    var yetki = yetkiliMi(p);
    var yy = y0 + 4;
    if (yetki) { A.btn(x0 + 4, yy, NW - 8, L.BH + 2, "haber_yaz", "Haber yaz", t, { tip: "ana", ikon: "edit" }); yy += L.BH + 6; }
    var katlar = ["Tumu"].concat(kategoriler());
    if (st.hk !== "Tumu" && !kategoriVarMi(st.hk)) st.hk = "Tumu";
    var oh = L.kucuk ? 16 : 18;
    var altSinir = y0 + H - 22 - (yetki ? oh + 2 : 0);
    for (var i = 0; i < katlar.length; i++) {
        if (yy + oh > altSinir) break;
        var n = 0;
        for (var j = 0; j < arr.length; j++) if ((i === 0 || lk(arr[j].kategori) === lk(katlar[i])) && !om[arr[j].id]) n++;
        var aktif = !st.hyaz && lk(st.hk) === lk(katlar[i]);
        var silW = (yetki && aktif && i > 0) ? 14 : 0;
        A.ogeSatir(x0 + 3, yy, NW - 6 - silW, oh, "haber_kat:" + katlar[i], katlar[i], null, n, aktif, t);
        if (i > 0 && !silW) A.r(x0 + NW - 8, yy + R(oh / 2) - 1, 3, 3, kategoriRenk(katlar[i]));
        if (silW) A.btn(x0 + NW - 17, yy + R((oh - 14) / 2), 14, 14, "haber_katsil:" + katlar[i], "", t, { ikon: "close", tip: "hayalet", fg: t.kotu });
        yy += oh + 1;
    }
    if (yetki && kategoriler().length < CONFIG.maxKategori) {
        A.btn(x0 + 4, yy + 2, NW - 8, oh - 2, "haber_katekle", "Kategori", t, { ikon: "add", tip: "hayalet", fg: t.soluk });
        yy += oh + 2;
    }
    if (yy + 22 < y0 + H) A.btn(x0 + 4, y0 + H - 20, NW - 8, 16, "haber_tumu", "Tumu okundu", t, { ikon: "visible" });

    var rx = x0 + NW + 5, rw = W - NW - 5;
```
