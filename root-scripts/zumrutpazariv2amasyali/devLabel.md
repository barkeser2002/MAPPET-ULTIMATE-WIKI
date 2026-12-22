# zumrutpazariv2amasyali.js — devLabel() (satır 529)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function devLabel(dv)
{
    var pct = Math.round(Math.abs(dv) * 100);

    if (dv <= -0.1) return {t: "\u25bc %" + pct + " ucuz", c: 0x69f0ae};
    if (dv >= 0.15) return {t: "\u25b2 %" + pct + " pahal\u0131", c: 0xffab40};

    return {t: "piyasa fiyat\u0131", c: 0x80cbc4};
}
```
