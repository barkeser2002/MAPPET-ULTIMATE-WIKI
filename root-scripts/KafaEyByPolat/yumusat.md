# KafaEyByPolat.js — yumusat() (satır 90)

[← KafaEyByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yumuşak geçiş eğrisi (başta ve sonda yavaş, ortada hızlı)
function yumusat(t)
{
    t = Math.max(0, Math.min(1, t));

    return t * t * (3 - 2 * t);
}
```
