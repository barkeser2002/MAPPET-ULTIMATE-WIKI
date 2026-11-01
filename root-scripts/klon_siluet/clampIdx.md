# klon_siluet.js — clampIdx() (satır 539)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function clampIdx(i, len)
{
    i = Math.round(i);
    if (i < 0 || i >= len) i = 0;
    return i;
}
```
