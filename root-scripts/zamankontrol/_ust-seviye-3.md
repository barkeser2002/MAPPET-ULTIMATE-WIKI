# zamankontrol.js — üst seviye kod

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](_ust-seviye-2.md)

```javascript
var RENK_KOD = { yellow: "§e", gold: "§6", aqua: "§b", green: "§a", white: "§f", red: "§c", light_purple: "§d", blue: "§9", dark_aqua: "§3", dark_green: "§2", dark_red: "§4", dark_purple: "§5", dark_blue: "§1", gray: "§7", dark_gray: "§8", black: "§0" };
var MESAJLAR = [
    { key: "m_durdur", ad: "Zamanı Durdurma", text: "Zaman Durdu!", renk: "yellow" },
    { key: "m_ac", ad: "Zamanı Açma", text: "Zaman Açıldı!", renk: "yellow" },
    { key: "m_geri", ad: "Zamanı Geriye Alma", text: "Zaman geriye alındı", renk: "yellow" },
    { key: "m_ileri", ad: "Zamanı İleriye Alma", text: "Zaman ileriye alındı", renk: "yellow" },
    { key: "m_yavaslat", ad: "Zamanı Yavaşlatma", text: "Zaman yavaşlatıldı", renk: "aqua" },
    { key: "m_hizlandir", ad: "Zamanı Hızlandırma", text: "Zaman hızlandırıldı", renk: "gold" },
    { key: "m_normal", ad: "Normale Dönme", text: "Zaman normale döndü", renk: "white" }
];
// =====================================================================
//   ARAYÜZ (SADE): 2 ekran -> ANA EKRAN ve AYARLAR
// =====================================================================
var W = 460, H = 254;
var C_ARKA = 0x070b1c, C_KART = 0x101831, C_CIZGI = 0x25305a, C_ALTIN = 0xf2c14e, C_MOR = 0x7c5cff, C_CYAN = 0x35d0ff;
var C_YESIL = 0x2fbf80, C_KIRMIZI = 0xe5484d, C_TURUNCU = 0xf5a524, C_YAZI = 0xe9edff, C_SOLUK = 0x8a94c2, C_DUGME = 0x1d2850;
```
