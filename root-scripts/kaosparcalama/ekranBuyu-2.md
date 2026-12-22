# kaosparcalama.js — ekranBuyu() (satır 1485)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranBuyu.md) · [sonraki](ekranBuyu-3.md)

```javascript
    S.card(246, 64, 224, 76, hd.h && hd.err === "" ? TH.red : TH.border);
    S.text("HEDEF", 258, 70, TH.dim, 0);

    if (hd.h)
    {
        var hp = 20, mhp = 20;

        try { hp = Number(hd.h.getHp()); mhp = Math.max(1, Number(hd.h.getMaxHp())); } catch (e1) { }

        S.text(SS + "l" + trunc(String(hd.h.getName()), 18), 258, 84, TH.text, 0);
        S.pill(462, 83, hd.h.isPlayer() ? "Oyuncu" : (hd.h.isNpc() ? "NPC" : "Canl\u0131"), TH.pink, 1);
        S.bar(258, 100, 192, 8, hp / mhp, 0xff8a9a, 0xc0143c);
        S.text(Math.ceil(hp) + "/" + Math.ceil(mhp), 456, 99, TH.dim, 1);

        if (hd.err !== "") S.text(trunc(hd.err, 36), 258, 114, TH.gold, 0);
        else S.text("Par\u00e7alanabilir \u2714", 258, 114, TH.green, 0);
    }
    else
    {
        S.text("\u2726", 358, 92, TH.faint, 0.5);
        S.text(trunc(hd.err, 36), 358, 108, TH.faint, 0.5);
    }

    // ---- ayar \u00f6zeti
    S.card(246, 146, 224, 58, TH.crimson);
    S.text(SS + "lAYAR \u00d6ZET\u0130", 258, 152, TH.text);

    var px = 258;

    px += S.pill(px, 166, "Kopma " + ayar.sure + " sn", TH.pink) + 3;
    px += S.pill(px, 166, "Z\u0131rh: " + ["K\u0131r", "D\u00fc\u015f\u00fcr", "Dokunma"][ayar.zirh], TH.red) + 3;
    S.pill(258, 183, "Son: " + ["Yerde tut", "\u00d6ld\u00fcr", "Toparla"][ayar.son], TH.gold);
    S.pill(346, 183, ayar.gizle ? "G\u00f6vde gizli" : "G\u00f6vde g\u00f6r\u00fcn\u00fcr", TH.dim);

    // ---- eylemler
    var izin = kullanabilirMi(p);
    var kopmada = rec && f.ph <= 1;
```
