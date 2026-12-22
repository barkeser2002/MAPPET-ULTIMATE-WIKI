# spatial_interference.js — üst seviye kod

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    id: "region", ad: "Mappet Bölgesi", sid: 3, sik: 3,
    ekran: true, ses: true, kod: true, titre: true, bulanti: false, parc: true,
    giris: "SİNYAL KAYBI"
};
// Sahte hata mesajları. {n} sayı, {k} 1-9, {p} yüzde, {hex} sekizli onaltılık
var HATA_SABLONLARI = [
    "java.lang.NullPointerException: Cannot invoke \"Space.render()\" because \"sector{n}\" is null",
    "java.lang.StackOverflowError: reality.sync() -> reality.sync()",
    "SEGFAULT at 0x{hex} (spatial_buffer)",
    "KERNEL PANIC: evren senkronu kayıp (kod 0x{hex})",
    "HATA: uzay_tamponu taşması (sektör {n})",
    "CODE-MAN: sinyal bütünlüğü %{p}",
    "WARN: ghost_entity#{n} referansı yetim kaldı",
    "ERR_SIGNAL_LOST (0x{hex}) - yeniden deneniyor {k}/9",
    "Zaman damgası geriye gitti: -{n}ms",
    "reality.checksum() != expected [{hex} / {hex}]",
    "FATAL: mekan_dokusu çözümlenemedi (offset {n})",
    "ArrayIndexOutOfBoundsException: Index {n} out of bounds for length {k}",
    "WARN: render_pipeline gecikmesi {n}ms (eşik 50ms)",
    "INFO: parazit filtresi devre dışı (kanal {k})"
];
// ---------------------------------------------------
//  SABİTLER
// ---------------------------------------------------
var S = "\u00a7";
var K_VERI = "si_veri";             // Sunucu state: bölgeler + ayar
var P_NAV = "si_nav";               // Oyuncu state: panel durumu
var P_MUAF = "si_muaf";             // Oyuncu state: 1 = ekran efektlerini kapattı
var LOOP_KEY = "si_loop_id";
var HB_KEY = "si_hb";
// ---------------------------------------------------
//  YÖNETİM PANELİ - altyapı
// ---------------------------------------------------
var W = 440;
var H = 264;
var MARJ = 16;
```
