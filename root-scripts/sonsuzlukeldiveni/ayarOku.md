# sonsuzlukeldiveni.js — ayarOku() (satır 254)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AYARLAR (sunucu geneli) ve TA\u015eLAR (oyuncuya \u00f6zel)
// ---------------------------------------------------------------------
function ayarOku(st)
{
    return {
        mod: num(st, "ts.s.mod", 0),          // 0 tozla\u015f (spectator), 1 \u00f6ld\u00fcr
        sec: num(st, "ts.s.sec", 0),          // 0 dengeli yar\u0131, 1 her ki\u015fi %50
        cin: num(st, "ts.s.cin", 1),          // 0 k\u0131sa, 1 normal, 2 uzun
        mob: num(st, "ts.s.mob", 1) === 1,
        npc: num(st, "ts.s.npc", 0) === 1,
        sky: num(st, "ts.s.sky", 1) === 1,
        auto: num(st, "ts.s.auto", 0),        // dakika, 0 = kendili\u011finden geri gelmez
        yar: num(st, "ts.s.yar", 0) === 1,    // creative/spectator da se\u00e7ilebilsin
        pro: num(st, "ts.s.pro", 0) === 1     // PROVA: kimse etkilenmez
    };
}
```
