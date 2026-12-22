# uzaytasi.js — portalKapat() (satır 943)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalKapat(c, id)
{
    var D = depo();
    var d = D.get("p").get(String(id));

    if (d === null || d === undefined) return false;

    try
    {
        var w = dunyaAl(c, d[1]);

        parcacik(w, "explode", d[2], d[3] + d[12], d[4], 6, 0.4, 0.4, 0.4, 0.05);
    }
    catch (err) {}

    D.get("p").remove(String(id));
    D.get("po").remove(String(id));

    return true;
}
```
