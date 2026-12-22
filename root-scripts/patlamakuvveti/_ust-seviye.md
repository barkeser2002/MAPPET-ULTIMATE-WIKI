# patlamakuvveti.js — üst seviye kod

[← patlamakuvveti.js](index.md) · [← Master](../../wiki.md)

```javascript
/*
 * SONIC CLAP SCRIPTI - Mappet (Minecraft 1.12.2, Nashorn JS)
 * =============================================================
 *
 * Nasil calisir:
 *   - Script çalıştığı anda (main) tetikleyen entity'nin konumu kaydedilir.
 *   - 2 saniye (40 tick) sonra o konumda "sonic clap" patlar:
 *       * Yarıçap içindeki tüm canlılara 120 hasar verilir + merkezden
 *         dışa doğru itme (knockback) uygulanır.
 *       * Yarıçap içindeki bloklar (id + meta olarak) hafızaya kaydedilip
 *         dünyadan kaldırılır (air yapılır).
 *   - Script BAŞLADIKTAN tam 20 saniye (400 tick) sonra -> yani patlamadan
 *     400 - 40 = 360 tick sonra -> kaldırılan bloklar oldukları gibi geri
 *     konur.
 *
 * Nereye koyulur / nasıl tetiklenir:
 *   - Bu dosyayı dünyanızın "mappet/scripts/" klasörüne koyun (dosya adı
 *     scriptin ID'si olur, örn. sonic_clap.js -> ID: sonic_clap).
 *   - İstediğiniz tetikleyiciye bağlayın: NPC etkileşimi, scripted item
 *     (sağ tık), bölge (region) tetikleyicisi, komut bloğu vs.
 *   - Elle denemek için: /mp script run sonic_clap
 *   - Giriş fonksiyonu "main" olmalı (Mappet varsayılanı budur).
 *
 * Not: 1 saniye = 20 tick (Minecraft sabiti).
 */
// ============== AYARLANABİLİR DEĞERLER ==============
var RADIUS         = 10;    // Patlamanın / kırılan blokların yarıçapı (blok)
var DAMAGE         = 5;  // Canlılara verilecek hasar (can puanı, 1 kalp = 2 HP)
var CLAP_DELAY     = 40;   // 2 saniye = 40 tick (script başından itibaren)
var RESTORE_DELAY  = 100;  // 20 saniye = 400 tick (script başından itibaren)
var KNOCKBACK      = 115;  // Merkezden dışa itme kuvveti
var AFFECT_CASTER  = false; // true yaparsan patlamayı başlatan entity de hasar/itme alır
// ======================================================
```
