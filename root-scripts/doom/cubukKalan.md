# doom.js — cubukKalan() (satır 2227)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function cubukKalan(r, id)
{
    if (id === "ucus") return 0;

    var y = yetBul(id);

    return y ? Math.max(0, kalanBekleme(r, y)) : 0;
}
```
