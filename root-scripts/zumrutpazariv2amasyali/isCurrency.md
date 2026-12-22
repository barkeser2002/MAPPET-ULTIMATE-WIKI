# zumrutpazariv2amasyali.js — isCurrency() (satır 189)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- zumrut islemleri
function isCurrency(s)
{
    return !s.isEmpty() && s.getItem().getId() === CFG.currency && s.getMeta() == 0 && !s.hasData();
}
```
