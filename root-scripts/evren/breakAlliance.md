# evren.js — breakAlliance() (satır 928)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function breakAlliance(c, a, b)
{
    var fa = facGet(c, a), fb = facGet(c, b);

    if (getRel(c, a, b) !== "ally") return res(false, "M\u00fcttefik de\u011filsiniz.");

    setRel(c, a, b, "neutral");
    hist(c, "ittifak", fa.n + ", " + fb.n + " ittifak\u0131n\u0131 bozdu.");
    tellFaction(c, fb, SS + "c" + fa.n + " ittifak\u0131 bozdu.");

    return res(true, "\u0130ttifak bozuldu.");
}
```
