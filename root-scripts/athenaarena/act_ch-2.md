# athenaarena.js — act_ch() (satır 1973)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](act_ch.md) · [sonraki](act_ch-3.md)

```javascript
        for (var i = 0; i < chs.length; i++)
        {
            if (chs[i].from.uid === X.uid) return res(false, "Zaten bekleyen bir meydan okuman var.");
            if (chs[i].from.uid === tuid || chs[i].to.uid === tuid) return res(false, "Rakip ba\u015fka bir meydan okumayla me\u015fgul.");
        }

        var fa = fighterOf(st, X.uid, X.name), fb = fighterOf(st, tuid, String(target.getName()));

        if (mode === "war" && !warRel(st, fa.fac, fb.fac)) return res(false, "Sava\u015f ma\u00e7\u0131 i\u00e7in birlikleriniz sava\u015fta olmal\u0131.");

        var id = nid(st, "c");

        jset(st, NS + "c." + id, {id: id, from: {uid: X.uid, n: X.name}, to: {uid: tuid, n: String(target.getName())}, mode: mode, t: now});

        athNotify(X.c, tuid, X.name + " sana " + MODES[mode].n + " d\u00fcellosu i\u00e7in meydan okudu! Arena'y\u0131 a\u00e7\u0131p kabul edebilirsin.", "gold");
        titleTo(target, "MEYDAN OKUMA", X.name + " - " + MODES[mode].n);
        sfx(target, "minecraft:block.note.pling", 1.5);
        bump(tuid);

        return res(true, String(target.getName()) + " oyuncusuna meydan okudun. Yan\u0131t bekleniyor.");
    }

    if (verb === "acc")
    {
        var ch = jget(st, NS + "c." + a[2], null);

        if (!ch || now - ch.t > CFG.challengeSeconds * 1000) return res(false, "Bu meydan okuman\u0131n s\u00fcresi dolmu\u015f.");
        if (ch.to.uid !== X.uid) return res(false, "Bu meydan okuma sana y\u00f6neltilmemi\u015f.");
        if (liveBattle(st, ch.from.uid) || liveBattle(st, X.uid)) return res(false, "Oyunculardan biri zaten bir ma\u00e7ta.");

        var rated = ch.mode !== "fr";
```
