# uzaytasi.js — donguAdimi() (satır 1143)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function donguAdimi(c)
{
    var D = depo();
    var simdiMs = simdi();
    var t = ctlGet("tk", 0) + 1;

    ctlSet("tk", t);
    ctlSet("dongu_son", simdiMs);

    portalAdimi(c, D, simdiMs, t);
    kuyuAdimi(c, D, simdiMs, t);
    kafesAdimi(c, D, simdiMs, t);

    if (D.get("p").size() === 0 && D.get("ku").size() === 0 && D.get("kf").size() === 0) { ctlSet("dongu", false); return; }

    c.scheduleScript("uzDongu", 2);
}
```
