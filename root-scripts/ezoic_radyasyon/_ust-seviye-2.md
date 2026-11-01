# ezoic_radyasyon.js — üst seviye kod

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   • 5 ayrı Custom Item oluştur, her birine "On Right Click" tetiği bağla:
//        Script: ezoic_radyasyon   Entry function:  ability1
//                                  Entry function:  ability2
//                                  Entry function:  ability3
//                                  Entry function:  ability4
//                                  Entry function:  ability5
//     (Veya 1 ana itemde main() menüsü olarak da kullanabilirsin.)
//   • "ezodm", "ezodm2", "ezoanim", "ezoanim2" Mappet event'lerini ayrıca
//     hazırla — bu script onları executeCommand ile tetikler.
// =====================================================================

var EZOIC_NAME      = "Ezoic";
var CHARGE_TICKS    = 60;   // 3 saniye
var INNER_RADIUS    = 15;   // partikül yoğunluk sınırı
var OUTER_RADIUS    = 30;   // gameplay etki sınırı
var RESTORE_TICKS   = 80;   // bloklar 4 saniye sonra geri gelir
var SHIELD_DURATION = 200;  // 10 saniye
var SPEED_DURATION  = 200;  // 10 saniye

// ---------- Entry noktaları ----------------------------------------






// Doğrudan ana entry — istersen menüye bağlayabilirsin


// =====================================================================
//  Helpers
// =====================================================================






// NoGravity'li, item drop'suz falling_block — yere düşüp blok yerleştirmez.
// Belirtilen lifetime'da silinir. Initial motion ile dışa savrulur.
var FB_LIFETIME = 14;




// =====================================================================
//  CHARGING — paylaşılan 3 saniyelik animasyon
```
