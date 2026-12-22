# dashh.js — üst seviye kod

[← dashh.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - Hucum (Dash/Charge) Yetenegi
// Ac/kapa calisir: acinca surekli hiz verir, kosarken yakinindaki dusmanlar
// periyodik olarak hasar alir + firlatilir (dogrudan entity motion ile "ucma").
// Tekrar tetiklenince kapanir.
// ============================================================================
var HUCUM = {
    SPEED_AMPLIFIER: 5,        // Hiz seviyesi (0=Speed I, 2=Speed III, vs.)
    HIT_RADIUS: 2,           // oyuncu etrafinda ne kadar mesafedeki dusmanlar vurulsun
    HASAR: 10.0,                // dogrudan hasar miktari (kalp degil, ham deger - 2.0 = 1 kalp) - dusuruldu
    FIRLATMA_YATAY: 21.6,       // oyuncudan uzaga yatay firlatma gucu
    FIRLATMA_DIKEY: 1,       // yukari firlatma gucu (ucma hissi)
    TARAMA_ARALIK_TICK: 1      // kac tick'te bir hasar/firlatma taramasi yapilsin (~0.3 sn)
};
```
