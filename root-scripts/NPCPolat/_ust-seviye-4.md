# NPCPolat.js — üst seviye kod

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_ust-seviye-3.md) · [sonraki](_ust-seviye-5.md)

```javascript
//  MOD / HEDEF
// ---------------------------------------------------
// ---------------------------------------------------
//  KOMUTLAR (hem GUI hem CHAT bunları kullanır)
// ---------------------------------------------------
// ---------------------------------------------------
//  BOT SOHBETİ (v14)
//  "selam bot", "seni kim kurdu" gibi yazdığında en yakındaki bot cevap verir.
//  Yazım hatalarını anlar: "selm bot", "sni kim krudu", "naber", "tsk" ...
//
//  Kurallar:
//   - Sadece yetkili kişiler (sen + yetki verdiklerin) ve kendi botları varken çalışır.
//   - Mesajında "bot" kelimesi geçerse konuşma başlar; sonraki SOHBET_SURE (60 sn) boyunca
//     "bot" demeden de devam edebilirsin ("seni kim kurdu" gibi).
//   - Cevabı en yakındaki bot verir: <BotV3> ... ; SOHBET_MESAFE blok içindekiler görür.
//   - Yeni cevap eklemek için aşağıdaki SOHBET listesine bir madde ekle.
//     kaliplar = [ [grup, grup], [grup] ... ]  -> bir kalıp, İÇİNDEKİ HER GRUPTAN en az bir
//     kelime mesajda varsa eşleşir (kelimeler küçük harf, Türkçe karakter yazmadan).
// ---------------------------------------------------
var SOHBET_MESAFE = 30;           // Sohbet cevabını bu mesafedeki (blok) oyuncular görür
var SOHBET_SURE = 60000;          // "bot" demeden konuşmaya devam süresi (milisaniye)
var KEY_SOHBET = "polat_sohbet";  // Oyuncu state: son sohbet zamanı
var SOHBET_ANLAMADIM = "Bunu anlayamadım komutanım, başka türlü söyler misin?";
var SOHBET_DINLIYORUM = "Buyurun komutanım, dinliyorum!";
// ---------------------------------------------------
//  2b) BOTU DÜZENLE (Kuvvet / Hız / Görünüm / Eşya) - SADECE YETKİLİLER
```
