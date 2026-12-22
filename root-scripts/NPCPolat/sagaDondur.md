# NPCPolat.js — sagaDondur() (satır 199)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sagaDondur(x, n)
{
    return (x >>> n) | (x << (32 - n));
}
```
