# codemanmarket.js — üst seviye kod

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  GECE PAZARI v2 - MARKET MENUSU (Mappet 1.12.2) [MOR & SIYAH / STOKLU]
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (menuyu acar), marketHandler (UI)
//  Veri: sunucu state "kanli_orman_market_v1" (yonetim paneliyle ortak)
// ---------------------------------------------------------------------
//  v1'e gore:
//   - Panel 416x232: 1080p/720p "Auto" GUI olcegi ve telefon 20:9'a sigiyor
//     (eski 640x360 Auto olcekte ekrandan tasiyordu).
//   - Gercek butonlar (dokunmatik + hover) ve kapat ikonu.
//   - Tiklamada menu bastan acilmiyor; sadece degisen katmanlar gonderiliyor.
//   - Secili slot ve durum yazisi state yerine bellekte (state_changed spami yok).
//   - Satin alirken urun, ekranda gorduguyle ayni mi kontrol ediliyor
//     (yonetici o sirada slotu degistirdiyse yanlis urun/fiyat alinmaz).
//   - Zumrut sayma/dusme ve yer kontrolu sadece ana envanter + sol el
//     (eskiden zirh slotlarina item yerlestirilebiliyordu).
//   - Yonetim paneli item'i tam NBT ile (snbt) kaydediyor; varsa o kullaniliyor.
// =====================================================================

var MARKET_CFG = {
    marketAdi: "GECE PAZARI",
    altBaslik: "CREEPYPASTA KARANLIK KARABORSASI",
    kayitAnahtari: "kanli_orman_market_v1",
    slotSayisi: 10,
    varsayilanStok: 3,
    zumrutId: "minecraft:diamond"
};

var TEMA = {
    dis: 0xff050308, govde: 0xff0b0614, kart: 0xff140a24, kartAcik: 0xff1f0e38,
    koyuKutu: 0xff080410, cizgi: 0xff4a1d7a, cizgiParlak: 0xff9d4edd,
    morKoyu: 0xff5a189a, parlakMor: 0xffc77dff, zumrut: 0xff37d67a, zumrutKoyu: 0xff124227,
    beyaz: 0xfff5f0ff, soluk: 0xffc4b5df, silik: 0xff7b689c, hata: 0xffff5c5c
};

var W = 416, H = 232;
var SLOT = [];
```
