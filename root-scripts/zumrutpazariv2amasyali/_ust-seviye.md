# zumrutpazariv2amasyali.js — üst seviye kod

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ZUMRUT PAZARI v3  -  Mappet sanal market (server-side)
//  Dosya adi: zumrut_pazari_v3.js
//
//  main(c)  -> marketi acar             (F9 tusuna bagla)
//  boot(c)  -> (onerilir) "oyuncu girisi" trigger'ina bagla; girisinde
//              bekleyen zumrutleri / iade esyalarini teslim eder ve
//              suresi dolan ilanlari temizler
//
//  v3 yenilikleri (v2 ile ayni veri anahtarlari: eski ilanlar ve gecmis korunur):
//   - GECMIS sekmesi bastan tasarlandi: net kar/zarar ozeti, Tumu/Satislar/Alislar
//     filtresi, hizali tablo (tur, esya ikonu, urun, karsi taraf, tutar, zaman),
//     sayfalama ve onayli "Gecmisi Temizle"
//   - Satin Al: piyasa karsilastirma etiketi (ucuz / piyasa fiyati / pahali)
//   - Satis Yap: "En ucuzdan %5 ucuz" hizli fiyat butonu
//   - Ilanlarim: toplam deger ozeti, suresi 24 saatten az kalan ilanlar turuncu
//
//  Not: Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi
//  (UTF-8/ANSI) ne olursa olsun bozulmaz.
// =====================================================================
var CFG = {
    currency: "minecraft:emerald",   // para birimi
    maxListings: 12,                 // oyuncu basina en fazla aktif ilan
    maxPrice: 20000,                 // tek ilan icin en yuksek fiyat
    perPage: 5,                      // sayfa basina ilan
    taxPercent: 0,                   // satis vergisi (%), 0 = vergi yok
    ttlDays: 7,                      // ilan suresi (gun), 0 = sinirsiz
    featureCost: 5,                  // vitrin ucreti (zumrut, odenen zumrut yok olur)
    featureHours: 24,                // vitrin suresi (saat)
```
