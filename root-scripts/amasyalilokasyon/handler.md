# amasyalilokasyon.js — handler() (satır 146)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();
    var last = ctx.getLast();

    if (last === "kapat")
    {
        p.closeUI();
        return;
    }

    if (last === "kopyala")
    {
        var r = parseInt("" + ctx.getData().getString("sayi"), 10);

        if (isNaN(r) || r < 1)
        {
            msg(p, S + "c1 ile " + MAX_RADIUS + " aras\u0131nda bir say\u0131 gir.");
            return;
        }
        if (r > MAX_RADIUS)
        {
            r = MAX_RADIUS;
            msg(p, S + "eMaksimum " + MAX_RADIUS + " olabilir, " + MAX_RADIUS + " kullan\u0131l\u0131yor.");
        }

        kopyalaBaslat(c, p, r);
    }
    else if (last === "yapistir")
    {
        yapistir(c, p);
    }

    try { ctx.get("durum").label(clipText(p.getName())); } catch (e) { }
}
```
