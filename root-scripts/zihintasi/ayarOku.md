# zihintasi.js — ayarOku() (satır 178)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  OYUNCU AYARLARI, ENERJ\u0130
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        mod: num(st, "zt_s_mod", 0),                // kontrol modu: 0 kukla, 1 takip
        sure: num(st, "zt_s_sure", 20),             // kontrol/yan\u0131lsama s\u00fcresi (sn)
        isin: clamp(num(st, "zt_s_isin", 2), 1, 3),
        rng: num(st, "zt_s_rng", 30),
        fx: clamp(num(st, "zt_s_fx", 2), 1, 3),
        notify: num(st, "zt_s_notify", 1) === 1,
        sel: clamp(num(st, "zt_sel", 0), 0, GUCLER.length - 1)
    };
}
```
