# RuhDegistirmePolat.js — hedefRedSebebi() (satır 180)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Seçilen oyuncu takasa uygun mu? Uygunsa "", değilse sebebini döndürür.
function hedefRedSebebi(c, h)
{
    if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return h.getName() + " takastan korunuyor.";
    if (h.getHp() <= 0) return h.getName() + " yaşamıyor.";
    if (h.getGameMode() === 3) return h.getName() + " spectator modunda.";
    if (mesgulMu(c, String(h.getUniqueId()))) return h.getName() + " zaten bir takasın içinde.";

    return "";
}
```
