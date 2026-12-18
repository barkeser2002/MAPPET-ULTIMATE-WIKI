# doom.js — calis() (satır 1284)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function calis(yer, f, c, p, r, w)
{
    try { f(c, p, r, w); } catch (err) { hataYaz(yer, err); }
}
```
