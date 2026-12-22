# evren.js — setWar() (satır 736)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function setWar(c, a, b, byName)
{
    var fa = facGet(c, a), fb = facGet(c, b);

    if (!fa || !fb) return res(false, "Birlik bulunamad\u0131.");
    if (getRel(c, a, b) === "war") return res(false, "Zaten sava\u015ftas\u0131n\u0131z.");

    setRel(c, a, b, "war");
    hist(c, "sava\u015f", fa.n + ", " + fb.n + " birli\u011fine SAVA\u015e \u0130LAN ETT\u0130!");
    tellFaction(c, fb, SS + "c" + fa.n + " size sava\u015f ilan etti!");
    tellFaction(c, fa, SS + "eSava\u015f ilan edildi: " + fb.n, byName);

    return res(true, fb.n + " birli\u011fine sava\u015f ilan ettin.");
}
```
