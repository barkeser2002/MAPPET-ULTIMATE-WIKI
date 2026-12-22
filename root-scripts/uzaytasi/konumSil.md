# uzaytasi.js — konumSil() (satır 500)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function konumSil(p, id)
{
    var l = konumlar(p);
    var y = [];

    for (var i = 0; i < l.length; i++) if (l[i].id !== id) y.push(l[i]);

    jYaz(p, "uz_konum", y);

    return y.length !== l.length;
}
```
