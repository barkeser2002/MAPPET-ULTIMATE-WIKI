# uzaytasi.js — gecmisEkle() (satır 521)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecmisEkle(p)
{
    var l = jOku(p, "uz_gecmis", []);
    var k = konumAl(p);

    l.push({ x: k.x, y: k.y, z: k.z, d: k.d, yaw: k.yaw, t: simdi() });

    while (l.length > MAKS_GECMIS) l.shift();

    jYaz(p, "uz_gecmis", l);
}
```
