# RuhDegistirmePolat.js — efektleriYenile() (satır 98)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuyu kilitler: yavaşlık + zıplayamama (her çağrıda yenilenir)
function efektleriYenile(p)
{
    efektVer(p, "slowness", 30, AYAR.yavaslik);
    efektVer(p, "jump_boost", 30, 130);   // 130 = zıplayamama (senin vakum scriptindeki değer)
}
```
