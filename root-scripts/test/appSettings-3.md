# test.js — appSettings() (satır 2682)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](appSettings-2.md) · [sonraki](appSettings-4.md)

```javascript
        G.text("HESAP OZETI", cx + 14, cy + 130, t.soluk, 0, 0);

        var satirlar = [
            ["Gelen mail", mailSay(p, "gelen"), t.vurgu2],
            ["Okunmamis mail", okunmamisMailSayisi(p), t.uyari],
            ["Dosya ve klasor", dosyalarAl(p).length, t.vurgu2],
            ["Galeri cizimi", galeriAl(p).length, t.vurgu2],
            ["Okunmamis haber", okunmamisHaberSayisi(p), t.uyari]
        ];
        for (var s = 0; s < satirlar.length; s++) {
            var sy2 = cy + 148 + s * 22;
            G.text(satirlar[s][0], cx + 18, sy2, t.soluk, 0, 0);
            G.text(String(satirlar[s][1]), cx + cw - 20, sy2, satirlar[s][2], 1, 0);
        }

        G.rect(cx + 14, cy + 270, cw - 28, 1, t.cizgi);
        G.btn(cx + 14, cy + 284, 140, 24, "app:about", t.vurgu, "Bu Bilgisayar", t.yazi, t.vurgu2);
        G.btn(cx + 160, cy + 284, 120, 24, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    } else if (st.ayarTab === "Veriler") {
        G.text("DEPOLAMA KULLANIMI", cx + 14, cy + 36, t.soluk, 0, 0);
        ayarDepolama(G, cx + 14, cy + 54, cw - 28, "Dosyalar", dosyalarAl(p).length, CONFIG.maxDosya, t.vurgu, t);
        ayarDepolama(G, cx + 14, cy + 88, cw - 28, "Mailler", maillerAl(p).length, CONFIG.maxMail, t.vurgu2, t);
        ayarDepolama(G, cx + 14, cy + 122, cw - 28, "Galeri", galeriAl(p).length, CONFIG.maxGaleri, t.uyari, t);
        ayarDepolama(G, cx + 14, cy + 156, cw - 28, "Haberler", haberleriAl().length, CONFIG.maxHaber, t.iyi, t);

        G.rect(cx + 14, cy + 194, cw - 28, 1, t.cizgi);
        G.text("VERI YONETIMI", cx + 14, cy + 206, t.soluk, 0, 0);
        metinCiz(G, "Dosyalar, mailler, cizimler ve ayarlar bu bilgisayara ozel sunucu state'lerinde tutulur. Sifirlama islemi geri alinamaz.", cx + 14, cy + 222, 70, 3, t.soluk, 10);
```
