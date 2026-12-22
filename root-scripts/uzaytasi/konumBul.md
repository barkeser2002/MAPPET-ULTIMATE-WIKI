# uzaytasi.js — konumBul() (satır 512)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function konumBul(p, id)
{
    var l = konumlar(p);

    for (var i = 0; i < l.length; i++) if (l[i].id === Number(id)) return l[i];

    return null;
}
```
