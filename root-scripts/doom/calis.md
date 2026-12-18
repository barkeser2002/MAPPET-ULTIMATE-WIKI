# doom.js — calis() (satır 1257)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function calis(yer, f, c, p, r, w)
{
    try { f(c, p, r, w); } catch (err) { hataYaz(yer, err); }
}
```
