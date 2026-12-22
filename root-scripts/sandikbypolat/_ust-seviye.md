# sandikbypolat.js — üst seviye kod

[← sandikbypolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
/**
 * sandik.js — Mappet 1.12.2 (Nashorn / ES5)
 *
 * Sandık, oyuncunun BAKTIĞI bloğun üstüne gökten düşer.
 * İçeriği ICERIK dizisinde yazan her şeydir — rastgelelik yok.
 * Mesaj/ses sadece iniş noktasına 30 blok yakındaki oyunculara gider.
 *
 * Kullanım:
 *   /mp script exec @p sandik
 *   /mp script exec @p sandik {x:200,y:70,z:-50}
 *   /mp script exec @p sandik iptal
 */
var AYAR = {
    yukseklik: 40,          // kaç blok yukarıdan düşecek
    bakisMesafesi: 48,      // en fazla kaç blok ileriye bakabilir
    efektSuresi: 100,       // iniş sonrası ışık sütunu (tick)
    etiket: "mp_sandik",
    havaiFisek: true,
    mesafe: 30,             // mesaj/ses yarıçapı (blok)
    herkeseBildir: false
};
var SECIM = "@e[tag=" + AYAR.etiket + "]";
/* ================================================================== */
/* SANDIĞIN İÇERİĞİ — BURAYI DÜZENLE                                  */
/* ================================================================== */
/*
 *  ["item_id", adet]                → düz item
 *  ["item_id", adet, "nbt"]         → büyülü / isimli item
 *  ['{tam item NBT}', adet]         → hazır NBT (başında { olacak)
 *
 *  Yazdığın sıra = sandıktaki slot sırası (0, 1, 2, ...)
 *  En fazla 27 satır.
 */
var ICERIK = [
    ["pearlstudios:baron_block", 64],
    ["minecraft:diamond", 8],
    ["minecraft:diamond_sword", 1, '{ench:[{id:16s,lvl:5s}],display:{Name:"Source Blade"}}']
];
// Hazır sandık NBT'si kullanmak istersen bunu doldur (ICERIK'i ezer). Yoksa null.
var SANDIK_NBT = null;
/* ------------------------------------------------------------------ */
```
