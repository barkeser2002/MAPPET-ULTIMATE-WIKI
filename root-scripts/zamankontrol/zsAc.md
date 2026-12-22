# zamankontrol.js — zsAc() (satır 2228)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsAc(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;

        bildir(p, "Zaman açıldı (" + zamaniAc(c, p, false) + " varlık)");
    }
    catch (err) { hataGoster(c, "zsAc", err); }
}
```
