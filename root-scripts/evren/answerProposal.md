# evren.js — answerProposal() (satır 885)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function answerProposal(c, id, accept)
{
    var pr = dget(c, "ev.prop", []), p = null, np = [], i;

    for (i = 0; i < pr.length; i++)
    {
        if (pr[i].id === id) p = pr[i];
        else np.push(pr[i]);
    }

    if (!p) return res(false, "Teklif bulunamad\u0131.");

    dset(c, "ev.prop", np);

    var fa = facGet(c, p.from), fb = facGet(c, p.to);

    if (!fa || !fb) return res(false, "Birlik art\u0131k yok.");

    if (!accept)
    {
        tell(c, fa.ld, SS + "c" + fb.n + " teklifinizi reddetti.");

        return res(true, "Teklif reddedildi.");
    }

    if (p.k === "ally")
    {
        setRel(c, p.from, p.to, "ally");
        hist(c, "ittifak", fa.n + " ve " + fb.n + " m\u00fcttefik oldu!");
        tellFaction(c, fa, SS + "a" + fb.n + " ile m\u00fcttefik oldunuz!");
        tellFaction(c, fb, SS + "a" + fa.n + " ile m\u00fcttefik oldunuz!");
    }
    else
    {
        setRel(c, p.from, p.to, "neutral");
        hist(c, "bar\u0131\u015f", fa.n + " ve " + fb.n + " bar\u0131\u015f yapt\u0131.");
        tellFaction(c, fa, SS + "a" + fb.n + " ile bar\u0131\u015f yap\u0131ld\u0131.");
        tellFaction(c, fb, SS + "a" + fa.n + " ile bar\u0131\u015f yap\u0131ld\u0131.");
    }

    return res(true, "Teklif kabul edildi.");
}
```
