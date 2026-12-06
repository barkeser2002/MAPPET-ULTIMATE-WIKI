# codemanemote.js — üst seviye kod

[← codemanemote.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  EMOTE MENUSU v2 (Mappet 1.12.2)
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (menuyu acar), handler (UI)
//  Her emote "mp event trigger <oyuncu> <olay>" calistirir.
// ---------------------------------------------------------------------
//  v1'e gore: tiklama koordinat hesabi yerine gercek butonlar (hover,
//  dokunmatik), emote listesi tek yerden ayarlaniyor, bos slotlar
//  pasif gorunuyor, kapat ikonu calisiyor.
// =====================================================================

// olay: "" ise buton pasif (bos slot)
var EMOTELAR = [
    { ad: "Yat", olay: "Yat" },
    { ad: "Kalk", olay: "Kalk" },
    { ad: "Otur", olay: "Otur" },
    { ad: "İşaret", olay: "Isaret" },
    { ad: "Boş Slot 1", olay: "" },
    { ad: "Boş Slot 2", olay: "" }
];

var W = 140, BTN_W = 110, BTN_H = 20, ARA = 5, UST = 32;
var H = UST + EMOTELAR.length * (BTN_H + ARA) + 6;
```
