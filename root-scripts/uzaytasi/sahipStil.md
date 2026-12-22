# uzaytasi.js — sahipStil() (satır 1161)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahipStil(c, ad, idx)
{
    var i = Number(idx);

    return EFEKT_STILLERI[(i >= 0 && i < EFEKT_STILLERI.length) ? i : 0];
}
```
