# zumrutpazariv2amasyali.js — namePrefix() (satır 677)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function namePrefix(l, now)
{
    if (isFeatured(l, now)) return "\u2605 ";
    if (l.e) return "\u2726 ";

    return "";
}
```
