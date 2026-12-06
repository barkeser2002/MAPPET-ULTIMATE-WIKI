# test.js — cizStartMenu() (satır 2895)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizStartMenu.md)

```javascript
        else ikon(G, u.ikon, ix + 33, iy + 14, 28, t.vurgu2);

        G.text(u.ad, ix + 47, iy + 56, t.yazi, 0.5, 0);

        if (u.id === "mail") {
            var um = okunmamisMailSayisi(p);
            if (um > 0) G.badge(ix + 72, iy + 6, um > 9 ? "9+" : String(um), t.kotu, t.yazi);
        }
        if (u.id === "news") {
            var uh = okunmamisHaberSayisi(p);
            if (uh > 0) G.badge(ix + 72, iy + 6, uh > 9 ? "9+" : String(uh), t.kotu, t.yazi);
        }

        G.hit(ix, iy, 94, 94, tehlike ? "kapat" : "app:" + u.id);
    }

    G.rect(x + 10, y + h - 36, w - 20, 1, 0xff1b1e21);
    G.btn(x + 10, y + h - 28, w - 20, 20, "app:desktop", 0xff3a3f45, "Masaustu", t.yazi, 0xff23262a);

    G.hit(x, y, w, h, "overlay_block");
}
```
