# soldierboy.js — ayarOku() (satır 300)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AYARLAR, RADYASYON DEPOSU
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        guc: clamp(num(st, "sb_s_guc", 2), 1, 3),
        yikim: num(st, "sb_s_yikim", 1) === 1,
        cv: num(st, "sb_s_cv", 1) === 1,
        radz: num(st, "sb_s_radz", 1) === 1,
        fx: clamp(num(st, "sb_s_fx", 2), 1, 3),
        lethal: num(st, "sb_s_lethal", 0) === 1,
        notify: num(st, "sb_s_notify", 1) === 1
    };
}
```
