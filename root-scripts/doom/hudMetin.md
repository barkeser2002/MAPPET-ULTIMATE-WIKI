# doom.js — hudMetin() (satır 662)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudMetin(r)
{
    var W = CFG.hudGenislik;
    var yari = Math.floor(W / 2);
    var s = [];
    var bas = "\u00a72\u00a7l" + CFG.baslik + "\u00a7r";

    if (r.ucus) bas += "  \u00a77Ucus \u00a7b" + (r.ucusKademe + 1) + "/3";

    s.push(bas);

    var t1 = "\u00a7bTech", t2 = "\u00a7f" + Math.floor(r.tech) + " \u00a77/ " + CFG.techMax;
    var m1 = "\u00a7aMagic", m2 = "\u00a7f" + Math.floor(r.magic) + " \u00a77/ " + CFG.magicMax;

    s.push(t1 + bosluk(W - genislik(t1) - genislik(t2)) + t2);
    s.push(cubuk(r.tech / CFG.techMax, "\u00a7b", W));
    s.push(m1 + bosluk(W - genislik(m1) - genislik(m2)) + m2);
    s.push(cubuk(r.magic / CFG.magicMax, "\u00a7a", W));

    for (var i = 0; i < YET.length; i += 2)
    {
        var sol = hucre(r, YET[i]);

        if (i + 1 < YET.length) sol += bosluk(yari - genislik(sol)) + hucre(r, YET[i + 1]);

        s.push(sol);
    }

    return s.join("\n");
}
```
