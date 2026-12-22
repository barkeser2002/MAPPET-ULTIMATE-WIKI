# uzaytasi.js — logEkle() (satır 160)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function logEkle(p, satir)
{
    var l = jOku(p, "uz_log", []);

    l.push(p2(new Date().getHours()) + ":" + p2(new Date().getMinutes()) + " " + satir);

    while (l.length > 5) l.shift();

    jYaz(p, "uz_log", l);
}
```
