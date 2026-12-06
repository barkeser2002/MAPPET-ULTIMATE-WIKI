# codemandeath.js — üst seviye kod

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    korlukAmplifier: 1,
    kilitKontrolTick: 2,    // Konum kilidi kontrol araligi (tick)
    kayitTick: 200,         // Kalan sure kac tick'te bir kaydedilsin (10 sn)
    titleGoster: true,
    gtaGecisEfekti: true,
    // Bu sebeplerle olunce olum yerine dogma noktasina donulur
    guvensizOlum: ["lava", "outOfWorld", "inWall", "drown", "hotFloor", "inFire", "onFire", "cactus"]
};
 
// Oyuncu durum anahtarlari (eski surumle ayni isimler korunuyor)
var S_SAYI = "olum_hapis_sayisi";   // string: kac kez hapse girdi
var S_BITIS = "olum_hapis_bitis";   // eski surum: bitis zamani (ms) - sadece okunur/temizlenir
var S_KALAN = "olum_hapis_kalan";   // string: kalan ms
var S_DON = "olum_hapis_don";       // string: "x,y,z,boyut" donus noktasi
var S_DAKIKA = "olum_hapis_dakika"; // string: bu hapsin toplam dakikasi
 
var AKTIF = {}; // ad -> { kimlik, kalanMs, son, adim, ... }

// Mohist sunucuda oyuncu state'leri boyut degisiminde/olumde kaybolabildigi
// icin veriler SUNUCU state'inde "<anahtar>_<uuid>" olarak tutulur.
// Eski surumden kalan oyuncu state'i sadece okunur (gecis).
var SS = null;
 
var KORLUK = null;
```
