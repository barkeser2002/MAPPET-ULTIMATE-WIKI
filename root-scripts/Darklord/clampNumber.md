# Darklord.js — clampNumber() (satır 2584)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function clampNumber(value, min, max)
{
    value = Number(value || 0);
    if (value < min) return min;
    if (value > max) return max;
    return value;
}
```
