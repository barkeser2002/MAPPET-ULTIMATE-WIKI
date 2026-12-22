# SuperDuyma.js — üst seviye kod

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// ============================================================================
// Mappet 1.12.2 - SUPER DUYMA
// Gucun sahibi, 248 blok icindeki herkesin sohbet mesajlarini (fisiltilari)
// mesafe ve yon bilgisiyle duyar. 248 bloktan uzaktakini DUYAMAZ.
//
// ACMA/KAPAMA: Scripti calistirinca (tus/ability trigger'i) guc ACILIR, tekrar
// calistirinca KAPANIR. Baslangicta kapalidir.
// DUYMA: Mappet sohbeti sadece CHAT trigger'indan gorebilir. Bu yuzden ayni
// scripti ayrica CHAT trigger'ina da bagla; guc aciksa mesajlari oradan alir.
// Tek trigger'in varsa (sadece chat) chat'e "duyma" yazarak da ac/kapa yapabilirsin.
// ============================================================================
var DUYMA = {
    MENZIL: 248,                   // en fazla bu kadar blok uzaktakini duyar
    SAHIPLER: ["OyuncuAdi"],      // gucu sadece bu oyuncu(lar) kullanabilir. Bos birakirsan herkes acabilir
    SAHIPLER_VARSAYILAN_ACIK: false,// false: guc kapali baslar, scripti calistirinca (tetikleyince) acilir
    NORMAL_SOHBET_MESAFESI: 30     // 30 blok ve yakini zaten normal duyulur, tekrar yazma (0 = hep yaz)
};
var TAG = "§5§l[S\u00fcper Duyma] §r";
var YONLER = ["kuzey", "kuzeydo\u011fu", "do\u011fu", "g\u00fcneydo\u011fu",
              "g\u00fcney", "g\u00fcneybat\u0131", "bat\u0131", "kuzeybat\u0131"];
```
