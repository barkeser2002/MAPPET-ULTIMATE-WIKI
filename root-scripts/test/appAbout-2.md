# test.js — appAbout() (satır 2807)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](appAbout.md)

```javascript
    G.text("Cevrimici  |  RP Hesabi", rx + 76, ry + 46, t.iyi, 0, 0);
    G.text("EzoicBook Pro", rx + 76, ry + 60, t.soluk, 0, 0);
    G.rect(rx + 12, ry + 86, rw - 24, 1, t.cizgi);

    var ist = [
        ["Posta", mailSay(p, "gelen")],
        ["Dosya", dosyalarAl(p).length],
        ["Galeri", galeriAl(p).length],
        ["Haber", okunmamisHaberSayisi(p)]
    ];
    for (var s = 0; s < ist.length; s++) {
        var sx = rx + 12 + s * 88;
        G.text(String(ist[s][1]), sx, ry + 100, t.vurgu2, 0, 0);
        G.text(ist[s][0], sx, ry + 116, t.soluk, 0, 0);
    }

    G.rect(bx, by, bw, bh, t.cam2);
    G.rect(bx, by, bw, 1, t.cizgi);
    G.text("SISTEM DURUMU", bx + 12, by + 10, t.soluk, 0, 0);
    G.rect(bx + 12, by + 24, bw - 24, 1, t.cizgi);

    var sistem = [
        ["Tarih", tarihStr()],
        ["Saat", saatStr(st.ayar)],
        ["Cevrimici oyuncu", String(ONLINE_SAYI)],
        ["Sunucu durumu", "Cevrimici"],
        ["Surum", "v" + CONFIG.surum],
        ["Motor", "Mappet 1.12.2 / Nashorn"]
    ];
    for (var k = 0; k < sistem.length; k++) {
        var ky = by + 34 + k * 18;
        G.text(sistem[k][0], bx + 14, ky, t.soluk, 0, 0);
        G.text(sistem[k][1], bx + bw - 14, ky, t.yazi, 1, 0);
    }

    G.rect(bx + 12, by + bh - 38, bw - 24, 1, t.cizgi);
    G.btn(bx + 12, by + bh - 28, 120, 20, "app:settings", t.vurgu, "Ayarlar", t.yazi, t.vurgu2);
    G.btn(bx + 140, by + bh - 28, 110, 20, "app:desktop", t.cam, "Masaustu", t.yazi, t.cizgi);
    G.btn(bx + 258, by + bh - 28, 94, 20, "kapat", t.kotu, "Kapat", t.yazi, t.cizgi);
}
```
