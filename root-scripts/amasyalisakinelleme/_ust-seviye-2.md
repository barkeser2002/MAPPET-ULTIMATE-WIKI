# amasyalisakinelleme.js — üst seviye kod

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   * Sahibi çıkış yapınca / ölünce / güç kapanınca hedefler otomatik çözülür.
// =====================================================================
var CFG = {
    RANGE: 40,                 // Varsayılan bakış menzili (en fazla 50)
    AIM_ASSIST: true,          // Bakış çizgisine yakın canlıyı da yakala
    AIM_RADIUS: 0.9,           // Nişan yardımı yarıçapı (blok)
    MAX_TARGETS: 30,           // Aynı anda en fazla hedef
    TICK_INTERVAL: 1,          // Döngü sıklığı (tick)
    ENFORCE_MS: 250,           // Kilit/efekt tazeleme aralığı (ms)
    AFFECT_PLAYERS: true,
    AFFECT_NPCS: true,         // Mappet NPC'leri
    AFFECT_MOBS: true,         // Vanilla / mod mobları
    OWNERS_IMMUNE: true,       // Gücü açık oyuncular birbirini donduramaz
    EXEMPT_PLAYERS: [],        // Asla dondurulmayacaklar, örn: ["Admin1"]
    ALLOWED_PLAYERS: [],       // Boş = herkes kullanabilir; doluysa sadece bunlar
    LOCK_LOOK: true,           // Hedefin kamerasını kilitle
    LOCK_GAMEMODE: true,       // Oyuncuyu Macera moduna al, bırakınca geri ver
    CLOSE_UI: true,            // Donuk oyuncunun açık GUI'sini kapat
    EFFECTS: true,             // Genel efekt anahtarı (kapalıysa hiç efekt yok)
    LOG: true
};
var K_ON = "yelloweyes_on";
var K_FROZEN = "yelloweyes_frozen";
var K_BY = "yelloweyes_by";
var K_TAB = "ye_tab";
var K_MSG = "ye_msg";
var K_GM = "ye_gm";
var HB_KEY = "ye_heartbeat";
var LOOP_KEY = "ye_loop_id";
// Renkler (ARGB int)
var C_GOLD = 0xFFFFD43B | 0;
var C_PANEL = 0xF20D0E13 | 0;
var C_HEAD_A = 0xFF4A3900 | 0;
var C_HEAD_B = 0xFF14110A | 0;
var C_LINE = 0xAAFFD43B | 0;
var PANEL_W = 300;
```
