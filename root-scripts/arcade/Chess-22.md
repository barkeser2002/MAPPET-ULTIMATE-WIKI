# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 22/31 · [önceki](Chess-21.md) · [sonraki](Chess-23.md)

```javascript
        // okunakli metin: Q R B N P
        var txt = [], names = [0, "P", "N", "B", "R", "Q"];

        for (var u = 5; u >= 1; u--)
        {
            var c = Math.max(0, init[u] - enemy[u]);

            if (c > 0) txt.push(c > 1 ? c + names[u] : names[u]);
        }

        return { text: txt.join(" "), pts: pts };
    }

    function sideName(s, side)
    {
        if (s.mode === 1) return side === s.me ? "Sen" : "Bilgisayar \u2022 " + LV[s.lv - 1];

        return side === 1 ? "Beyaz" : "Siyah";
    }

    function badge(g, x, y, side)
    {
        var edge = side === 1 ? 0x2b1d12 : 0x000000;
        var fill = side === 1 ? 0xf4ead2 : 0x3d3d4a;

        R(g, x + 2, y, 8, 12, C(0xff, edge));
        R(g, x, y + 2, 12, 8, C(0xff, edge));
        R(g, x + 2, y + 1, 8, 10, C(0xff, fill));
        R(g, x + 1, y + 2, 10, 8, C(0xff, fill));
        R(g, x + 3, y + 2, 3, 3, C(0x80, 0xffffff));
    }

    function drawCard(g, s, side, y, b)
    {
        var active = (s.ph === "play" && !s.mnu && s.t === side);

        R(g, PX - 1, y - 1, PWID + 2, 36, C(0xff, active ? 0xffd740 : 0x2a3442));
        GR(g, PX, y, PWID, 34, C(0xff, 0x131b27), C(0xff, 0x0b1019));

        badge(g, PX + 6, y + 5, side);
        TX(g, sideName(s, side), PX + 23, y + 6, active ? 0xffe082 : 0xffffff);

        var capd = capturedBy(b, side), other = capturedBy(b, -side);

        TX(g, capd.text === "" ? "-" : capd.text, PX + 6, y + 21, 0x90a4ae);

        if (capd.pts - other.pts > 0) TX(g, "+" + (capd.pts - other.pts), PX + PWID - 5, y + 21, 0x69f0ae, 1, 0);

        if (active) R(g, PX + PWID - 9, y + 6, 4, 4, C(0xff, 0x69f0ae));
    }

    function drawHud(g, s)
    {
        g.removeAll();
```
