# NPCPolat.js — üst seviye kod

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var KUVVET_DEGER = 0;             // (otomatik) 0 = NPC'nin kendi hasarı
var KEY_TAMYETKI = "npc_tamyetki"; // SUNUCU state: TAM YETKİLİ isimler (küçük harf, ; ile ayrılmış)
var KEY_YETKI = "npc_yetkili";   // SUNUCU state: scripti kullanabilen isimler (küçük harf, ; ile ayrılmış)
var HATA_YETKI = "§c[HATA] Bu scripti kullanma yetkin yok! Sadece script sahibi ve onun yetki verdiği kişiler kullanabilir.";
// Chat'te tanınan komutlar (sonuna ! konur)
var KOMUTLAR = ["botspawn", "takip", "takib", "dur", "koruma", "saldir", "saldır", "imha", "morphuygula", "asker", "rahat", "yardim", "yardım"];
// =====================================================================
//  SIFRE KORUMASI (v17)
//
//  Sifre bu dosyada DUZ YAZI olarak YOKTUR. Sadece tuzlanmis ve binlerce kez
//  tekrar karistirilmis SHA-256 ozeti (hash) saklanir; bu ozetten sifreye geri
//  donulemez, dosyayi okuyan sifreyi goremez.
//  Dogru sifre bir kez girilince oyuncu UUID'siyle SUNUCUYA kaydedilir ve bir
//  daha sorulmaz. Sifreyi ileride degistirirsen herkesin onayi otomatik sifirlanir.
//  Yanlis denemeler sinirlidir: SIFRE_MAKS_DENEME kez yanlis girenler
//  SIFRE_KILIT_MS sure kilitlenir.
// =====================================================================
var SIFRE_TUZ = "BURAYA_KENDI_TUZUNU_YAZ";
var SIFRE_TUR = 5000;
var SIFRE_HASH = "BURAYA_KENDI_SIFRE_OZETINI_YAZ";
var SIFRE_MAKS_DENEME = 10;        // Bu kadar yanlis denemeden sonra kilitlenir
var SIFRE_KILIT_MS = 300000;      // Kilit suresi (milisaniye): 300000 = 5 dakika
// ---------------------------------------------------
//  YARDIMCI FONKSİYONLAR
// ---------------------------------------------------
// ---------------------------------------------------
```
