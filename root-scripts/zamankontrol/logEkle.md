# zamankontrol.js — logEkle() (satır 217)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function logEkle(p, satir)
{
    var d = new Date();
    var s = (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes() + " " + satir;
    var l = [];

    try { l = JSON.parse(ayarMetin(p, "zs_log") || "[]"); } catch (err) { l = []; }

    l.push(s);

    while (l.length > 5) l.shift();

    ayarMetinYaz(p, "zs_log", JSON.stringify(l));
}
```
