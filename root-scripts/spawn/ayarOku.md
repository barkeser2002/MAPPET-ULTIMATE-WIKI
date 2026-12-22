# spawn.js — ayarOku() (satır 219)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AYARLAR, ENERJI
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        dmg: clamp(num(st, "hs_s_dmg", 2), 1, 3),
        boy: clamp(num(st, "hs_s_boy", 2), 1, 3),
        rng: num(st, "hs_s_rng", 20),
        asure: num(st, "hs_s_asure", 4),
        isure: num(st, "hs_s_isure", 2),
        fx: clamp(num(st, "hs_s_fx", 2), 1, 3),
        lethal: num(st, "hs_s_lethal", 0) === 1,
        notify: num(st, "hs_s_notify", 1) === 1,
        lore: num(st, "hs_s_lore", 0) === 1,
        yak: num(st, "hs_s_yak", 1) === 1,
        gozler: num(st, "hs_s_gozler", 1) === 1
    };
}
```
