# mask.js — secLeft() (satır 86)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function secLeft(until)
{
    return Math.max(0, Math.ceil((until - nowMs()) / 1000));
}
```
