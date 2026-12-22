# zumrutpazariv2amasyali.js — bumpStats() (satır 348)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function bumpStats(st, uid, earned, spent, sold, bought)
{
    var s = getJSON(st, "market.s." + uid, {e: 0, s: 0, so: 0, bo: 0});

    s.e += earned;
    s.s += spent;
    s.so += sold;
    s.bo += bought;
    setJSON(st, "market.s." + uid, s);
}
```
