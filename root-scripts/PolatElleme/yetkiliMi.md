# PolatElleme.js — yetkiliMi() (satır 21)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(p)
{
    return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;
}
```
