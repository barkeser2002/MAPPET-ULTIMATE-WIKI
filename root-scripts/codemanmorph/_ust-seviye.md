# codemanmorph.js — üst seviye kod

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  CODE-MAN RP - MORPH MENUSU + MORPH KONTROL v2 (ZORUNLU SKIN)
//  (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar:
//   menu         -> Morph secim menusunu acar
//   morphKontrol -> player_login: morph yoksa kayitli skini geri yukler,
//                   kayit da yoksa (kapatilamayan) menuyu acar
//   menuHandler  -> UI
// ---------------------------------------------------------------------
//  v1'e gore:
//   - Panel 416x232: 1080p/720p "Auto" GUI olcegi ve telefon 20:9'a sigiyor
//     (eski 600x340 Auto olcekte ekrandan tasiyordu).
//   - Gercek butonlar; tiklamada menu bastan acilmiyor, onizleme morph'u ve
//     yazilar yerinde guncelleniyor.
//   - Skin kutusuna her harf yazildiginda state yaziliyordu (updateDelay 0
//     + setString) -> kaldirildi; taslak bellekte tutuluyor.
//   - Morph'u zaten olan oyuncu menuyu ESC / X ile kapatabilir; sadece
//     morph'u olmayan oyuncu icin menu kapatilamaz.
//   - morphKontrol, kayitli skini olan oyuncuya menuyu tekrar acmak yerine
//     morph'unu sessizce geri giydirir.
//   - Sunucu tetiginde "ilk oyuncuyu sec" yedegi kaldirildi (yanlis oyuncuya
//     menu acilabiliyordu).
// =====================================================================
 
var CONFIG = {
    sunucu: "CODE-MAN  //  KAYIP DOSYALAR",
    morphErkek: "blockbuster.fred",
    morphKadin: "blockbuster.alex",
    yuklemeUrl: "https://mutluresim.com/",
    olay: "karakter_olustu",
    skinMax: 320,
    girisGecikme: 40, // player_login'den sonra kac tick beklensin (istemci hazir olsun)
    yaraticiDemorphSerbest: true // Yaratici moddakiler (yoneticiler) demorph atabilsin mi
};
 
var RENK = {
```
