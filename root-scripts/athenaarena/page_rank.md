# athenaarena.js — page_rank() (satır 1784)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_rank-2.md)

```javascript
function page_rank(X, col)
{
    var st = X.st;
    var mode = flt(X, "rk", "rt");
    var i;

    head(col, "S\u0131ralama ve Cephe");
    chips(col, X, "rk", [["rt", "Arena Reytingi"], ["wr", "Cephe Durumu"]], mode);
    gap(col, 2);

    if (mode === "wr")
    {
        var rel = scan(st, ATH + "d.");
        var wars = [];

        for (i = 0; i < rel.length; i++)
        {
            if (rel[i].s === "war") wars.push(rel[i]);
        }

        if (wars.length === 0)
        {
            line(col, "\u015eu anda aktif bir sava\u015f yok.", 0x78909c);

            return;
        }

        for (i = 0; i < wars.length; i++)
        {
            var fa = jget(st, ATH + "f." + wars[i].a, null);
            var fb = jget(st, ATH + "f." + wars[i].b, null);

            if (!fa || !fb) continue;

            var ws = jget(st, warKey(wars[i].a, wars[i].b), {sa: 0, sb: 0, n: 0});

            entry(col, {
                t1: "[" + fa.tg + "] " + fa.n + "  vs  [" + fb.tg + "] " + fb.n, c1: 0xffffff,
                t2: ws.n + " muharebe  \u2022  sava\u015f " + ago(wars[i].t) + " ba\u015flad\u0131",
                r1: ws.sa + " - " + ws.sb, rc: 0xff8a65, rw: 56, h: 26
            });
        }

        line(col, "Cephe skoru, Sava\u015f modundaki d\u00fcello galibiyetlerinden olu\u015fur. RP yetkilileri fetih kararlar\u0131nda bunu dikkate alabilir.", 0x607d8b, 11);

        return;
    }

    var rk = rankedStats(st);

    if (rk.length === 0) line(col, "Hen\u00fcz dereceli ma\u00e7 oynanmad\u0131.", 0x78909c);
```
