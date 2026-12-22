# evren.js — resolveBattle() (satır 792)

[← evren.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](resolveBattle-2.md)

```javascript
// forced: "a" | "d" | null (otomatik). Savaşı çözer ve haritayı günceller.
function resolveBattle(c, b, forced, byName)
{
    var map = mapState(c), T = MD().tiles[b.to], D = map[b.to];

    // savunmacı bölgeyi zaten kaybettiyse saldırıyı iptal et, askerler geri döner
    if (!D || D.o !== b.df)
    {
        if (map[b.from] && map[b.from].o === b.af) map[b.from].tr += b.tr;

        mapPut(c, map);
        b.st = "bitti";
        b.win = "";
        b.res = "B\u00f6lgenin sahibi de\u011fi\u015fti\u011fi i\u00e7in iptal.";
        saveBattle(c, b);

        return res(true, b.res);
    }

    var atk = b.tr * (0.85 + Math.random() * 0.3);
    var def = (D.tr * (1 + 0.25 * D.fo) * TERRAIN[T.t].def + 8) * (0.85 + Math.random() * 0.3);
    var aWins = forced ? (forced === "a") : (atk > def);
    var fa = facGet(c, b.af), fd = facGet(c, b.df);
    var text;

    if (aWins)
    {
        var lossA = clamp(def / Math.max(atk, 1) * 0.8, 0.1, 0.8);
        var surv = Math.max(1, Math.round(b.tr * (1 - lossA)));
        var wasCap = D.cp;

        map[b.to] = { o: b.af, tr: surv, fo: Math.max(0, D.fo - 1), cp: 0 };
        text = (fa ? fa.n : "?") + " " + T.n + " b\u00f6lgesini fethetti (" + surv + " asker kald\u0131)" + (wasCap ? " \u2014 BA\u015eKENT D\u00dc\u015eT\u00dc!" : ".");
    }
    else
    {
        var lossD = clamp(atk / Math.max(def, 1) * 0.8, 0.1, 0.8);

        D.tr = Math.max(0, Math.round(D.tr * (1 - lossD)));
        text = (fd ? fd.n : "?") + " " + T.n + " b\u00f6lgesini savundu; sald\u0131ran ordu da\u011f\u0131ld\u0131.";
    }
```
