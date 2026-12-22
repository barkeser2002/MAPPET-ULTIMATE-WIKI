# NPCPolat.js — üst seviye kod

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var ISINLAN_MESAFE = 0;           // 0 = ASLA ışınlanma. Örn. 60 yaparsan 60 bloktan uzak bot yanına ışınlanır
var KEY_BOTS = "polat_botlar";    // Oyuncu state: bot UUID listesi
var KEY_MODE = "polat_mod";       // Oyuncu state: takip / saldir / koruma / dur
var KEY_LOOP = "polat_loop";      // Oyuncu state: döngü kimliği
var KEY_HEDEF = "polat_hedef";    // Oyuncu state: hedef UUID
var KEY_LASTHP = "polat_lasthp";  // Oyuncu state: son bilinen can
var KEY_BEYAZ = "polat_beyaz";    // Oyuncu state: saldırılmayacak isimler (küçük harf, ; ile ayrılmış)
var KEY_HEDEFAD = "polat_hedefad"; // Oyuncu state: saldırılan oyuncunun adı (UUID bulunamazsa yedek)
var KEY_KUVVET = "polat_kuvvet";  // Oyuncu state: botların vuruş hasarı (2 = 1 kalp)
var KEY_HIZ = "polat_hiz";        // Oyuncu state: botların yürüme hızı
var KEY_MORPH = "polat_morph";    // Oyuncu state: yeni botlara uygulanacak morph (SNBT)
var KEY_SKIN = "polat_skin";      // Oyuncu state: yeni botlara uygulanacak skin (URL / texture yolu)
var KEY_ESYA = "polat_esya";      // Oyuncu state: botların eline verilecek eşya (SNBT metni)
var KEY_KASK = "polat_kask";      // Oyuncu state: bot kaskı (SNBT)
var KEY_GOGUS = "polat_gogus";    // Oyuncu state: bot göğüslüğü (SNBT)
var KEY_BACAK = "polat_bacak";    // Oyuncu state: bot pantolonu (SNBT)
var KEY_BOT = "polat_botayak";    // Oyuncu state: bot botları/ayakkabısı (SNBT)
var MAX_KUVVET = 200;             // Girilebilecek en yüksek kuvvet
var MIN_HIZ = 0.5;                // Girilebilecek en düşük / en yüksek hız
var MAX_HIZ = 4;
var HIZ_ORAN = 1;                 // (otomatik) botTick her döngüde ayarlar
```
