# test.js — cizBildirim() (satır 2957)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizBildirim-2.md)

```javascript
function cizBildirim(G, p, st) {
    var t = st.tema;
    var x = 412, y = 30, w = 300, h = 330;

    G.rect(x + 4, y + 4, w, h, 0x66000000);
    G.rect(x, y, w, h, t.cam);
    cerceve(G, x, y, w, h, t.cizgi);
    G.rect(x + 1, y + 1, w - 2, 30, t.bar);
    G.rect(x + 1, y + 30, w - 2, 1, t.cizgi);

    G.text("BILDIRIMLER", x + 12, y + 10, t.yazi, 0, 0);
    G.btn(x + w - 70, y + 6, 58, 18, "notif_clear", t.cam2, "Temizle", t.soluk, t.cizgi);

    var um = okunmamisMailSayisi(p);
    var uh = okunmamisHaberSayisi(p);
    var dn = dosyalarAl(p).length;
    var gn = galeriAl(p).length;
    var mn = maillerAl(p).length;

    var satirlar = [
        { ikon: "mail", baslik: "Posta", alt: um > 0 ? String(um) + " okunmamis mail" : "Yeni mail yok", act: "notif_mail", renk: t.vurgu2, sayi: um },
        { ikon: "news", baslik: "Haberler", alt: uh > 0 ? String(uh) + " okunmamis haber" : "Tum haberler okundu", act: "notif_news", renk: t.iyi, sayi: uh },
        { ikon: "folder", baslik: "Dosyalar", alt: String(dn) + " dosya ve klasor", act: "notif_files", renk: t.uyari, sayi: 0 },
        { ikon: "gallery", baslik: "Galeri", alt: String(gn) + " kayitli cizim", act: "notif_gallery", renk: 0xffa78bfa, sayi: 0 },
        { ikon: "settings", baslik: "Sistem", alt: st.mesaj ? kisalt(st.mesaj, 32) : "Sistem hazir", act: "notif_settings", renk: t.soluk, sayi: 0 },
        { ikon: "pc", baslik: "Depolama", alt: String(mn) + " / " + String(CONFIG.maxMail) + " mail", act: "notif_settings", renk: t.soluk, sayi: 0 }
    ];

    for (var i = 0; i < satirlar.length; i++) {
        var s = satirlar[i];
        var ry = y + 38 + i * 42;
        G.rect(x + 6, ry, w - 12, 38, i % 2 === 0 ? t.cam2 : t.cam);
        G.rect(x + 6, ry, 2, 38, s.renk);
        ikon(G, s.ikon, x + 16, ry + 12, 14, s.renk);
```
