# YaziStiliByPolat.js — üst seviye kod

[← YaziStiliByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  YAZI STILI (Mappet 1.12.2)
//
//  main : TEK giris. Server > Chat tetikleyicisine bu scripti (fonksiyon: main) bagla.
//         - Chat mesaji geldiyse (message degeri varsa) stil uygulanir.
//         - Normal calistirilirsa (komut/item/buton) GUI acilir.
//         - Sohbete  !stil  yazmak da GUI'yi acar (mesaj gorunmez).
//
//  Stiller (secim oyuncuya ozeldir, oyuncunun state'inde saklanir):
//   - 303 Stil   : mesaj sohbetten silinir, 30 blok icindekilerin ekraninin ORTASINDA (title) koyu kirmizi (dark_red) cikar
//   - Master Stil: mesaj sohbetten silinir, 30 blok icindekilere sade beyaz (kalin degil) sohbet satiri olarak gider
//   - Normal Stil: secim sifirlanir, sohbet varsayilana doner
// =====================================================
var MENZIL = 30;            // Mesajin gorunecegi yaricap (blok)
var DEBUG = false;          // true: sohbete yazinca sana teshis mesaji gelir (sorun cozulunce false yap)
var K_STIL = "yazi_stili";  // oyuncu state anahtari: "303" | "master" | (bos = normal)
var GUI_W = 260;
var GUI_H = 214;
// Kart: { id, ad, aciklama, y, renk (secili dolgu), sonuk (secili degilken), vurgu (cerceve/golge) }
var KARTLAR = [
    { id: "stil_303",    ad: "303 Stil",    aciklama: "Ekranın ortasında koyu kırmızı yazı", y: 46,  renk: 0xB01818, sonuk: 0x3A0C0C, vurgu: 0xFF3030, anahtar: "303" },
    { id: "stil_master", ad: "Master Stil", aciklama: "Sade beyaz sohbet satırı",           y: 98,  renk: 0x6A6A78, sonuk: 0x2A2A33, vurgu: 0xE8E8E8, anahtar: "master" },
    { id: "stil_normal", ad: "Normal Stil", aciklama: "Varsayılan sohbet (stil kapalı)",     y: 150, renk: 0x2E8B4A, sonuk: 0x143A22, vurgu: 0x50E080, anahtar: "" }
];
```
