# uzaytasi.js — portalListesi() (satır 964)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalListesi(sahipAd)
{
    var D = depo();
    var ks = anahtarlar(D.get("p"));
    var l = [];

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("p").get(ks[i]);
        var o = D.get("po").get(ks[i]);

        if (d !== null && o !== null && (sahipAd === null || lc(o) === lc(sahipAd))) l.push({ id: d[0] | 0, d: d, sahip: String(o) });
    }

    l.sort(function (a, b) { return a.id - b.id; });

    return l;
}
```
