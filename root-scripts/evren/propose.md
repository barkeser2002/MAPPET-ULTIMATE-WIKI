# evren.js — propose() (satır 856)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// diplomasi teklifleri
function propose(c, kind, from, to)
{
    var fa = facGet(c, from), fb = facGet(c, to);

    if (!fa || !fb) return res(false, "Birlik bulunamad\u0131.");

    var rel = getRel(c, from, to);

    if (kind === "ally" && rel === "ally") return res(false, "Zaten m\u00fcttefiksiniz.");
    if (kind === "ally" && rel === "war") return res(false, "Sava\u015f s\u0131ras\u0131nda ittifak olmaz; \u00f6nce bar\u0131\u015f.");
    if (kind === "peace" && rel !== "war") return res(false, "Sava\u015fta de\u011filsiniz.");

    var pr = dget(c, "ev.prop", []);

    for (var i = 0; i < pr.length; i++)
    {
        if (pr[i].k === kind && ((pr[i].from === from && pr[i].to === to) || (pr[i].from === to && pr[i].to === from)))
        {
            return res(false, "Bekleyen bir teklif zaten var.");
        }
    }

    pr.push({ id: nextId(c, "prop"), k: kind, from: from, to: to, ts: now() });
    dset(c, "ev.prop", pr);
    tell(c, fb.ld, SS + "e" + fa.n + SS + "f birli\u011finden " + (kind === "ally" ? "ittifak" : "bar\u0131\u015f") + " teklifi geldi (Diplomasi sekmesi).");

    return res(true, (kind === "ally" ? "\u0130ttifak" : "Bar\u0131\u015f") + " teklifi g\u00f6nderildi.");
}
```
