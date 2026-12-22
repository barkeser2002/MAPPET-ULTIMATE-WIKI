# zihingucu.js — drawDyn() (satır 1541)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](drawDyn.md) · [sonraki](drawDyn-3.md)

```javascript
            var ls = wrapText(Z.intent ? Z.intent.text : "Zihin okunuyor...", 21);

            for (var i = 0; i < ls.length && i < 2; i++) TX(g, ls[i], X, Y + 24 + i * 11, Z.intent && Z.intent.danger ? 0xff7777 : 0xcfc2ee);

            if (Z.eta !== undefined && Z.eta >= 0 && Z.eta < 3) TX(g, "VURU\u015eA " + Z.eta.toFixed(1) + " sn", X, Y + 46, 0xff5555);
        }
        else
        {
            TX(g, "\u25cf OKUMA: KAPALI", X, Y, 0x8a8aa8);
            TX(g, "Seni okuyan: " + readersGet(name, worldTime(p)).length, X, Y + 11, 0x6a6088);
        }

        TX(g, "Odak " + Math.round(f) + "%", X, 202, 0xffffff);
        bar(g, X, 213, W, 5, f / FOCUS_MAX, shieldOn(p) ? 0x55e6ff : VI);
        TX(g, "G\u00fc\u00e7 " + powerOf(p) + "  \u2022  " + (shieldOn(p) ? "Kalkan: " + MODE_NAMES[smode(p)] : "Kalkan yok"), X, 222, 0x8a7ab0);
    }
    else if (tab === 1)
    {
        var bn = bondName(p), q = bondPending(p);

        if (bn.length > 0)
        {
            var o = c.getServer().getPlayer(bn);

            TX(g, "\u00a76\u21c4 Ba\u011f: \u00a7f" + bn + (o ? " \u00a77" + arrowTo(p, o.getPosition()) + " " + Math.round(dist3(p.getPosition(), o.getPosition())) + "m" : " \u00a78(\u00e7evrimd\u0131\u015f\u0131)"), PW / 2, 238, 0xffffff, 0.5, 0);
        }
        else if (q) TX(g, "\u00a76Bekleyen ba\u011f iste\u011fi: \u00a7f" + q.from, PW / 2, 238, 0xffffff, 0.5, 0);
        else TX(g, "Zihin ba\u011f\u0131: yok", PW / 2, 238, 0x6a6088, 0.5, 0);

        var box = jget("mz.inbox." + name) || [], y = 258;

        for (var j = Math.max(0, box.length - 2); j < box.length; j++)
        {
            var t = box[j].t;
```
