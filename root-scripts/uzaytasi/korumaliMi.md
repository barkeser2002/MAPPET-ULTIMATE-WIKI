# uzaytasi.js — korumaliMi() (satır 434)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function korumaliMi(c, e)
{
    var ad = lc(e.getName());
    var l = istisnaOku(c);

    for (var i = 0; i < l.length; i++) if (lc(l[i]) === ad) return true;

    return false;
}
```
