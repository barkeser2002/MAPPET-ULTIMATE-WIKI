# codemanmarketyonetimpaneli.js — üst seviye kod

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  GECE PAZARI v2 - YONETIM PANELI (Mappet 1.12.2) [MOR & SIYAH / STOKLU]
// ---------------------------------------------------------------------
//  Fonksiyonlar: main (paneli acar), yonetimHandler (UI)
//  Veri: sunucu state "kanli_orman_market_v1" (market ile ortak)
// ---------------------------------------------------------------------
//  v1'e gore:
//   - YETKI KONTROLU: sadece OP'lar (veya YETKILILER listesi) acabilir ve
//     buton kullanabilir. Eskiden paneli acabilen herkes fiyat/stok
//     degistirebiliyordu.
//   - Panel 416x232 (Auto GUI olcegi + telefon uyumlu), gercek butonlar.
//   - Tiklamada panel bastan acilmiyor; sadece degisen katmanlar gonderiliyor.
//   - Secili slot / durum yazisi state yerine bellekte.
//   - Eldeki item tam NBT ile (snbt) kaydediliyor: buyu, isim, lore vs.
//     birebir korunuyor (eski JSON yontemi NBT tiplerini bozabiliyordu).
//   - "KAYDET" butonu kaldirildi: her degisiklik zaten aninda kaydediliyordu.
// =====================================================================

var PANEL_CFG = {
    marketAdi: "GECE PAZARI",
    altBaslik: "YONETIM PANELI",
    kayitAnahtari: "kanli_orman_market_v1",
    slotSayisi: 10,
    varsayilanFiyat: 10,
    varsayilanStok: 3
};

// OP olmayan ama paneli kullanabilecek oyuncular (kucuk/buyuk harf fark etmez)
var YETKILILER = [];

var TEMA = {
    dis: 0xff050308, govde: 0xff0b0614, kart: 0xff140a24, kartAcik: 0xff1f0e38,
    koyuKutu: 0xff080410, cizgi: 0xff4a1d7a, cizgiParlak: 0xff9d4edd,
    morKoyu: 0xff5a189a, parlakMor: 0xffc77dff, zumrut: 0xff37d67a, zumrutKoyu: 0xff124227,
    beyaz: 0xfff5f0ff, soluk: 0xffc4b5df, silik: 0xff7b689c, uyari: 0xffffb84d, hata: 0xffff5c5c
};

var W = 416, H = 232;
```
