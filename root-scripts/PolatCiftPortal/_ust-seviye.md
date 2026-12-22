# PolatCiftPortal.js — üst seviye kod

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  ÇİFT HOLOGRAM PORTAL - DÖNGÜ (v3 - partikül efektleri)
// ----------------------------------------------------------------------------
//  Scripti çalıştır (fonksiyon "main") -> BAKTIĞIN oyuncunun etrafında iki portal açılır:
//     * biri ayağının 1 blok ALTINDA (alt portal)
//     * biri kafasının 5 blok ÜSTÜNDE (üst portal)
//  Oyuncu üst portaldan çıkıp YAVAŞÇA süzülerek aşağı iner (animasyonlu), alt portala
//  "girer" -> o anda HASAR alır (varsayılan 40) -> üst portaldan tekrar çıkar. Bu SONSUZ
//  BİR DÖNGÜDÜR: oyuncu ölene, çıkana ya da sen durdurana kadar sürer.
//
//  v3 YENİLİK - PARTİKÜL / SES EFEKTLERİ (PARTIKUL = false yaparsan hepsi kapanır):
//     * YAKALANMA: oyuncu yakalandığı anda bulunduğu yerde "kafes" şeklinde içe çöken halkalar +
//       portal girdabı + patlama; ardından ~1.5 sn boyunca etrafında daralan mor/mavi sarmal
//       (spiral) ve en sonda büyük bir parlama.
//     * DÖNGÜ BOYUNCA: oyuncuyu saran zıt yönde dönen iki "bağ halkası", etrafında yörüngede
//       dönen 3 ışık küresi, iki portal arasında akan enerji hattı ve portalların çerçevesinde
//       dönen renkli halkalar.
//     * HER GEÇİŞTE: alt portalda darbe dalgası + kıvılcım, iki portal arasında dikey şimşek,
//       üst portaldan çıkışta patlama. Oyuncu ölürse büyük bir patlama.
//     * SERBEST BIRAKINCA: totem parıltısı.
//
//  Kullanım:
//     * Bir oyuncuya bak + scripti çalıştır  -> o oyuncuda döngü başlar
//     * Scripti tekrar çalıştır (aynı oyuncuya bakarken ya da hiç kimseye bakmazken)
```
