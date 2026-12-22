# amasyalienerjiisini.js — ayarOku() (satır 183)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  OYUNCU AYARLARI, ENERJ\u0130, \u0130STAT\u0130ST\u0130K
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        col: clamp(num(st, "eb_s_col", 0), 0, RENKLER.length - 1),
        pow: clamp(num(st, "eb_s_pow", 2), 1, 4),
        rng: num(st, "eb_s_rng", 20),
        fx: clamp(num(st, "eb_s_fx", 2), 1, 3),
        pierce: num(st, "eb_s_pierce", 0) === 1,
        keep: num(st, "eb_s_keep", 0) === 1,
        push: num(st, "eb_s_push", 1) === 1,
        track: num(st, "eb_s_track", 1) === 1
    };
}
```
