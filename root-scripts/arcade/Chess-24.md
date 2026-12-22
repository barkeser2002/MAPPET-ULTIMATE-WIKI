# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 24/31 · [önceki](Chess-23.md) · [sonraki](Chess-25.md)

```javascript
            TX(g, (n + 1) + ".", PX + 6, ry, 0x607d8b);
            TX(g, s.mv[wi], PX + 32, ry, wi === lastIdx ? 0xffd740 : 0xcfd8dc);

            if (bi < s.mv.length) TX(g, s.mv[bi], PX + 84, ry, bi === lastIdx ? 0xffd740 : 0xcfd8dc);

            ry += 10;
        }
    }

    // --- menu yerlesimi (tahta orijinine gore)
    function menuLayout(s)
    {
        var rows = [];

        if (!s.fresh) rows.push("cont");

        rows.push("m1", "m2", "m3", "lv");

        var h = 40 + rows.length * 24 + 30;

        return { rows: rows, h: h, y0: Math.floor((CS * 8 - h) / 2), x0: 16, w: 208 };
    }

    function menuRowY(L, k) { return L.y0 + 34 + k * 24; }

    function menuRowAt(s, x, y)
    {
        var L = menuLayout(s);

        for (var k = 0; k < L.rows.length; k++)
        {
            var ry = menuRowY(L, k);

            if (x >= L.x0 + 4 && x <= L.x0 + L.w - 4 && y >= ry && y <= ry + 20) return k;
        }

        return -1;
    }

    function promoAt(x, y)
    {
        if (y < 102 || y > 146) return -1;

        for (var k = 0; k < 4; k++)
        {
            var px = 22 + k * 52;

            if (x >= px && x <= px + 44) return [5, 4, 3, 2][k];
        }

        return -1;
    }

    function drawOvl(g, s)
    {
        g.removeAll();

        var x, y, k;

        if (s.mnu)
        {
            var L = menuLayout(s);
            var bx = BX + L.x0, by = BY + L.y0;
            var labels = { cont: "Devam et", m1: "Bilgisayar \u2022 Beyaz oyna", m2: "Bilgisayar \u2022 Siyah oyna", m3: "\u0130ki oyuncu" };
            var nums = { cont: "Tab", m1: "1", m2: "2", m3: "3", lv: "" };
```
