# zumrutpazariv2amasyali.js — netText() (satır 912)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function netText(price)
{
    return "Eline ge\u00e7ecek: " + netOf(price) + " " + Z + (CFG.taxPercent > 0 ? "  (vergi %" + CFG.taxPercent + ")" : "");
}
```
