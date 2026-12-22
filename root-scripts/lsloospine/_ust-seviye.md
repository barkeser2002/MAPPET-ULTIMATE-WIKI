# lsloospine.js — üst seviye kod

[← lsloospine.js](index.md) · [← Master](../../wiki.md)

```javascript
var TELEKINEZI_MENZIL    = 5;
var TELEKINEZI_ACI_ESIGI = 15;
// Hologram oluşunca hedef GM3 (izleyici) olur, bu süre sonunda eski moduna döner
var GM3_SURE_SN = 10;            // saniye (istediğin süreye değiştir)
var K_ESKI_MOD = "tele_eski_mod"; // Hedef state: eski oyun modu
var K_AKTIF = "tele_gm3_aktif";   // Hedef state: GM3 sayacı çalışıyor mu (1/0)
var K_TOK = "tele_gm3_tok";       // Hedef state: sayaç kimliği (yeniden tetiklenirse eskisi iptal olur)
```
