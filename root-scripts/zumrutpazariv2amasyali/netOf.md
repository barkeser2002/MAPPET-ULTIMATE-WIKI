# zumrutpazariv2amasyali.js — netOf() (satır 129)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function netOf(price)
{
    return price - Math.floor(price * CFG.taxPercent / 100);
}
```
