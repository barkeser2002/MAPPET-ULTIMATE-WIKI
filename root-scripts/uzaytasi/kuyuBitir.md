# uzaytasi.js — kuyuBitir() (satır 1082)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kuyuBitir(c, id)
{
    var D = depo();
    var d = D.get("ku").get(String(id));

    if (d === null || d === undefined) return;

    try
    {
        var w = dunyaAl(c, d[1]);

        parcacik(w, "largeexplode", d[2], d[3], d[4], 3, 0.8, 0.5, 0.8, 0);
        parcacik(w, "portal", d[2], d[3], d[4], 40, 1.2, 0.8, 1.2, 1.5);
    }
    catch (err) {}

    D.get("ku").remove(String(id));
    D.get("kuo").remove(String(id));
}
```
