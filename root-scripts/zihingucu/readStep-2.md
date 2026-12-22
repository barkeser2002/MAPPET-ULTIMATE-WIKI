# zihingucu.js — readStep() (satır 810)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](readStep.md) · [sonraki](readStep-3.md)

```javascript
    if (depth > (Z.depth || 1))
    {
        Z.depth = depth;
        p.sendTitle("\u00a7dDerin okuma: seviye " + depth);
        p.sendSubtitle(depth === 2 ? "\u00a77Can, e\u015fya ve duygu a\u00e7\u0131ld\u0131" : "\u00a77Odak ve d\u00fc\u015f\u00fcnceler a\u00e7\u0131ld\u0131");

        if (pcfg(p, "snd") > 0) snd(world, "minecraft:block.note.pling", pp.x, pp.y, pp.z, 0.5, 0.6 + depth * 0.4);
    }

    Z.depth = depth;

    // vurusa kalan sure tahmini
    var eta = -1;

    if (!Z.decoy && Z.cl > 0.8 && dist > 3.3 && (a.id === "atilis" || a.id === "vurmak")) eta = (dist - 3.3) / Z.cl;
    else if (!Z.decoy && a.id === "vurmak") eta = 0.3;

    if (Z.last !== a.id) { Z.last = a.id; Z.lastAt = L.age; }

    Z.intent = a;
    Z.eta = eta;

    // ekran gosterimi
    if (L.age % 4 === 0)
    {
        var line = "\u00a75\u25c9 \u00a7d" + Z.name + " \u00a78\u2502 " + (a.danger ? "\u00a7c" : "\u00a7f") + a.text;

        if (eta >= 0 && eta < 3) line += " \u00a78\u2502 \u00a7cVuru\u015fa " + eta.toFixed(1) + "s";

        if (Z.partial) line += " \u00a78(bulan\u0131k)";
        else
        {
            line += " \u00a78\u2502 \u00a77" + Math.round(a.conf * 100) + "% \u00a78\u2502 \u00a77" + Math.round(dist) + "m";

            if (depth >= 2) line += " \u00a78\u2502 \u00a7c\u2764" + Math.round(t.getHp()) + "/" + Math.round(t.getMaxHp()) + " \u00a78\u2502 \u00a77" + Z.item.name + " \u00a78\u2502 \u00a7e" + emotionOf(a, hpFrac);
            if (depth >= 3) line += " \u00a78\u2502 \u00a7dodak: " + focusOf(t);
        }

        var bl = bondLine(c, p);

        if (bl.length > 0) line += "   " + bl;

        p.sendActionBar(line);
    }
```
