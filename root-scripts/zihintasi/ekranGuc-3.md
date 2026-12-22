# zihintasi.js — ekranGuc() (satır 1359)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ekranGuc-2.md) · [sonraki](ekranGuc-4.md)

```javascript
    if (sel.id === "ses")
    {
        S.text(SS + "lZ\u0130H\u0130N SES\u0130", 204, 200, TH.green);
        S.text("Hedefin zihnine f\u0131s\u0131ldanacak mesaj:", 204, 212, TH.dim, 0);
        S.input("in.msg", 80, 204, 224, 254, 18);
        S.button("ses:send", "\u2709 G\u00f6nder", 204, 246, 110, 20, "success", "Bakt\u0131\u011f\u0131n ki\u015fiye telepatik mesaj g\u00f6nder");
        S.text(trunc(str(st, "zt_msg") || "(son mesaj yok)", 20), 320, 251, TH.faint, 0);
    }
    else
    {
        var hd = hedefAl(p, ayar.rng, ayar);
        var h = hd.h;

        S.text(SS + "lHEDEF PENCERES\u0130", 204, 199, sel.renk);

        if (h)
        {
            var d = okuma(h);

            morphOnizleme(S, hedefMorph(h), 200, 210, 44, 58);

            S.text(SS + "l" + trunc(d.n, 16), 252, 212, TH.text, 0);
            S.pill(462, 211, d.t, TH.cyan, 1);
            S.bar(252, 224, 150, 7, d.hp / d.mhp, 0xff8a8a, 0xc23b3b);
            S.text(Math.ceil(d.hp) + "/" + Math.ceil(d.mhp), 408, 223, TH.dim, 0);
            S.text("Elinde: " + trunc(d.el, 14) + "  Z\u0131rh: " + d.zirh + "/4" + (d.food >= 0 ? "  A\u00e7l\u0131k: " + d.food : ""), 252, 234, TH.dim, 0);
            S.text(SS + "o" + trunc(d.dus[0], 42), 252, 246, TH.gold, 0);

            if (hd.err !== "") S.text(trunc(hd.err, 44), 252, 258, TH.orange, 0);
            else S.text(d.x + ", " + d.y + ", " + d.z, 252, 258, TH.faint, 0);
        }
        else
        {
            S.text("\u2726", 331, 220, TH.faint, 0.5);
            S.text(hd.err, 331, 236, TH.faint, 0.5);
            S.text("Men\u00fcy\u00fc bir canl\u0131ya bakarak a\u00e7.", 331, 248, TH.faint, 0.5);
        }
    }
```
