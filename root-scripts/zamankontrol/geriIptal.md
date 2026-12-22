# zamankontrol.js — geriIptal() (satır 1161)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriIptal(c)
{
    var D = depo();
    var ks = anahtarlar(D.get("geri"));

    for (var i = 0; i < ks.length; i++)
    {
        var e = varlikBul(c, ks[i]);
        var job = D.get("geri").get(ks[i]);

        if (e && job) geriBitir(c, e, ks[i], job);
        else D.get("geri").remove(ks[i]);
    }

    return ks.length;
}
```
