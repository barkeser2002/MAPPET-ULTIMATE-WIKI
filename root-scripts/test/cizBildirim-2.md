# test.js — cizBildirim() (satır 2957)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizBildirim.md)

```javascript
        G.text(s.baslik, x + 38, ry + 7, t.yazi, 0, 0);
        G.text(s.alt, x + 38, ry + 21, t.soluk, 0, 0);
        if (s.sayi > 0) G.badge(x + w - 34, ry + 8, s.sayi > 9 ? "9+" : String(s.sayi), t.kotu, t.yazi);
        G.hit(x + 6, ry, w - 12, 38, s.act);
    }

    G.rect(x + 8, y + h - 44, w - 16, 1, t.cizgi);
    G.btn(x + 8, y + h - 34, 136, 24, "notif_readall", t.vurgu, "Tumunu Okundu", t.yazi, t.vurgu2);
    G.btn(x + 150, y + h - 34, 142, 24, "notif_settings", t.cam2, "Ayarlar", t.yazi, t.cizgi);

    G.hit(x, y, w, h, "overlay_block");
}
```
