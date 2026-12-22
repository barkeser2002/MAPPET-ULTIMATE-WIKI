# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 23/31 · [önceki](Chess-22.md) · [sonraki](Chess-24.md)

```javascript
        var b = decB(s.b);
        var topSide = s.flip ? 1 : -1;

        drawCard(g, s, topSide, 38, b);
        drawCard(g, s, -topSide, 244, b);

        // durum kutusu
        var y = 78, col = 0x80d8ff, l1 = "", l2 = "";

        if (s.mnu) { l1 = "Yeni oyun"; l2 = "Bir mod se\u00e7"; col = 0xab47bc; }
        else if (s.ph === "over") { l1 = s.res; l2 = s.res2 || ""; col = 0xffd740; }
        else if (s.think) { l1 = "D\u00fc\u015f\u00fcn\u00fcyor..."; l2 = "Bilgisayar hamle yap\u0131yor"; col = 0xffa726; }
        else if (s.promo) { l1 = "Terfi"; l2 = "Ta\u015f\u0131n\u0131 se\u00e7"; col = 0x69f0ae; }
        else if (s.chk) { l1 = "\u015eAH!"; l2 = "S\u0131ra: " + (s.t === 1 ? "Beyaz" : "Siyah"); col = 0xff5252; }
        else { l1 = "S\u0131ra: " + (s.t === 1 ? "Beyaz" : "Siyah"); l2 = "Hamle " + s.fm; col = 0x80d8ff; }

        R(g, PX - 1, y - 1, PWID + 2, 36, C(0xff, 0x2a3442));
        R(g, PX, y, PWID, 34, C(0xff, 0x0d121b));
        R(g, PX, y, 3, 34, C(0xff, col));
        TX(g, l1, PX + 10, y + 6, col);
        TX(g, l2, PX + 10, y + 20, 0x90a4ae);

        // hamle listesi
        R(g, PX - 1, 117, PWID + 2, 122, C(0xff, 0x2a3442));
        R(g, PX, 118, PWID, 120, C(0xff, 0x0b1019));
        TX(g, "HAMLELER", PX + 6, 122, 0x607d8b);
        R(g, PX + 4, 133, PWID - 8, 1, C(0xff, 0x1d2838));

        var pairs = Math.ceil(s.mv.length / 2), rows = 10;
        var from = Math.max(0, pairs - rows), n, ry = 137;

        if (s.mv.length === 0) TX(g, "Hen\u00fcz hamle yok", PX + 6, ry, 0x455a64);

        for (n = from; n < pairs; n++)
        {
            var wi = n * 2, bi = n * 2 + 1;
            var lastIdx = s.mv.length - 1;
```
