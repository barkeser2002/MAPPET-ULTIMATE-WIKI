# simbiyort.js — free() (satır 128)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function free(w, x, y, z)
{
    return !solid(w, x, y, z) && !solid(w, x, y + 1, z);
}
```
