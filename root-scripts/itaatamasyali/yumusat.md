# itaatamasyali.js — yumusat() (satır 332)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yumusak gecis egrisi (basta ve sonda yavas, ortada hizli)
function yumusat(t)
{
    t = Math.max(0, Math.min(1, t));

    return t * t * (3 - 2 * t);
}
```
