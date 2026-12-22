# NPCPolat.js — üst seviye kod

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_ust-seviye-4.md) · [sonraki](_ust-seviye-6.md)

```javascript
// ---------------------------------------------------
// Botun skinini değiştirir. Mappet sürümüne göre birkaç yolu dener, çalışırsa true döner.
var SKIN_HATA = "";
// ---------------------------------------------------
//  BOTA EŞYA / ZIRH VER - yardımcılar (v9)
// ---------------------------------------------------
// Slot tanımları: id = UI bileşen kimliği, key = state anahtarı, ad = mesajlarda görünen isim
var SLOTLAR = [
    { id: "esya", key: KEY_ESYA, ad: "Eşya" },
    { id: "kask", key: KEY_KASK, ad: "Kask" },
    { id: "gogus", key: KEY_GOGUS, ad: "Göğüslük" },
    { id: "bacak", key: KEY_BACAK, ad: "Pantolon" },
    { id: "bot", key: KEY_BOT, ad: "Bot" }
];
// Bota morph uygular. Başarılıysa true.
var MORPH_HATA = "";
// =====================================================================
//  v16: "rahat!" KOMUTU
//
//  Botlar 10'lu sıralar halinde, komutana dönük, YÜRÜYEREK dizilir.
//  Hepsi yerine geçince (ya da en fazla 15 sn sonra) sırayla
//  "EMREDERSİNİZ KOMUTANIM!" yazar.
//  Chat'ten "rahat!" / "bot rahat!" ya da "Bota Komut Ver" ekranındaki
//  "Rahat!" butonuyla çalışır.
// =====================================================================
var RAHAT_SIRA = 10;              // Bir sırada kaç bot (10'lu sıralar)
var RAHAT_ONU = 4;                // İlk sıra komutandan kaç blok ilerde dizilsin
var RAHAT_ARALIK = 1.3;           // Aynı sıradaki botlar arası boşluk (blok)
var RAHAT_SATIR_ARALIK = 1.6;     // Sıralar arası boşluk (blok)
var RAHAT_YAKIN = 0.8;            // Yerine bu kadar yaklaşan bot "yerinde" sayılır
```
