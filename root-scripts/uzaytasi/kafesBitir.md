# uzaytasi.js — kafesBitir() (satır 1102)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function kafesBitir(c, id)
{
    var D = depo();
    var d = D.get("kf").get(String(id));

    if (d === null || d === undefined) return;

    try
    {
        var w = dunyaAl(c, d[1]);

        parcacik(w, "explode", d[2], d[3], d[4], 4, d[5] * 0.4, d[5] * 0.3, d[5] * 0.4, 0.05);
    }
    catch (err) {}

    var ks = anahtarlar(D.get("kfu"));

    for (var i = 0; i < ks.length; i++) if (String(ks[i]).indexOf(id + ":") === 0) D.get("kfu").remove(ks[i]);

    D.get("kf").remove(String(id));
    D.get("kfo").remove(String(id));
}
```
