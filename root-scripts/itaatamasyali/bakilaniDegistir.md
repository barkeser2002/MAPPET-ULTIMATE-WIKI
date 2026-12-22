# itaatamasyali.js — bakilaniDegistir() (satır 343)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ESAS ISLEM: baktigin oyuncuyu egdir / kaldir
//  Dondurur: { hata: "...", ad: "...", egik: true/false }
// ---------------------------------------------------
function bakilaniDegistir(c, player)
{
    var sonuc = player.rayTrace(A.menzil);

    if (!sonuc.isEntity()) return { hata: "Bir oyuncuya bakmal\u0131s\u0131n! (en fazla " + A.menzil + " blok)" };

    var hedef = sonuc.getEntity();

    if (hedef === null || hedef === undefined || !hedef.isPlayer()) return { hata: "Bakt\u0131\u011f\u0131n \u015fey bir oyuncu de\u011fil!" };

    return hedefDegistir(c, player, hedef);
}
```
