# spawnpelerin.js — ayarOku() (satır 194)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AYARLAR, ENERJI
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        dmg: clamp(num(st, "lt_s_dmg", 2), 1, 3),
        rng: num(st, "lt_s_rng", 20),
        fx: clamp(num(st, "lt_s_fx", 2), 1, 3),
        lethal: num(st, "lt_s_lethal", 0) === 1,
        notify: num(st, "lt_s_notify", 1) === 1,
        gozler: num(st, "lt_s_gozler", 1) === 1,
        pelerin: num(st, "lt_s_pelerin", 1) === 1,
        dus: num(st, "lt_s_dus", 1) === 1,
        form: clamp(num(st, "lt_form", 0), 0, FORM.length - 1)
    };
}
```
