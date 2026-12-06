# test.js — appNews() (satır 2526)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](appNews-2.md)

```javascript
function appNews(G, p, st) {
    var t = st.tema;
    var navX = 22, navY = 66, navW = 132, navH = 336;
    var listX = 162, listY = 66, listW = 270, listH = 336;
    var readX = 440, readY = 66, readW = 258, readH = 336;

    var hepsi = haberleriAl();
    var okunan = okunanHaberler(p);
    var okMap = {};
    for (var o = 0; o < okunan.length; o++) okMap[okunan[o]] = 1;

    G.rect(navX, navY, navW, navH, t.cam2);
    G.rect(navX, navY, navW, 1, t.cizgi);
    G.text("HABERLER", navX + 10, navY + 7, t.yazi, 0, 0);
    G.text("EzoicHaber", navX + 10, navY + 20, t.soluk, 0, 0);
    G.rect(navX + 8, navY + 34, navW - 16, 1, t.cizgi);

    var katlar = ["Tumu", "Sehir", "Guvenlik", "Ekonomi", "Etkinlik", "Sistem"];
    for (var i = 0; i < katlar.length; i++) {
        var ky = navY + 42 + i * 30;
        var aktif = st.newsKat === katlar[i];
        var sayi = haberKategoriSayisi(katlar[i], hepsi);
        G.rect(navX + 8, ky, navW - 16, 26, aktif ? t.secim : t.cam);
        if (aktif) G.rect(navX + 8, ky, 3, 26, t.vurgu);
        G.rect(navX + 16, ky + 9, 8, 8, katlar[i] === "Tumu" ? t.soluk : kategoriRenk(katlar[i]));
        G.text(katlar[i], navX + 30, ky + 9, aktif ? t.yazi : t.soluk, 0, 0);
        G.text(String(sayi), navX + navW - 14, ky + 9, t.soluk, 1, 0);
        G.hit(navX + 8, ky, navW - 16, 26, "news_cat:" + katlar[i]);
    }

    G.rect(navX + 8, navY + navH - 76, navW - 16, 1, t.cizgi);
    G.text("TOPLAM", navX + 10, navY + navH - 64, t.soluk, 0, 0);
    G.text(String(hepsi.length) + " haber", navX + navW - 10, navY + navH - 64, t.yazi, 1, 0);
    G.text("OKUNMAMIS", navX + 10, navY + navH - 50, t.soluk, 0, 0);
    G.text(String(okunmamisHaberSayisi(p)), navX + navW - 10, navY + navH - 50, t.uyari, 1, 0);
```
