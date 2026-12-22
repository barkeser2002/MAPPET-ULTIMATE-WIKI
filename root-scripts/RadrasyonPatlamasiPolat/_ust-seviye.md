# RadrasyonPatlamasiPolat.js — üst seviye kod

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  ZEHİRLİ PATLAMA - Mappet Script (v2)
//  Giriş fonksiyonu: main
//
//  1) Scripti çalıştırınca GUI açılır: patlama yarıçapını yaz (en fazla 50) -> "Patlat"
//  2) Bulunduğun yerde o yarıçapta DAİRE biçiminde çukur açılır: zeminden aşağı ~5 blok
//     (kenarlar rastgele daha sığ), zeminin ÜSTÜNDEKİ bloklar da (8 blok) patlar.
//     Gür bir TNT patlama sesi çalar
//  3) Patlama (yıkım) BİTTİKTEN sonra, KIRILAN YERDEN (çukurun içinden) küçük YEŞİL parçacıklar
//     yükselir (oyuncuların üzerinde/etrafında parçacık ÇIKMAZ)
//  4) HASAR (v2): script çalıştığı AN, alandaki oyunculara BİR KEZ hasar verilir
//     (30 blok ve altı = 500, 50 blok = 800, arası orantılı). Saniye saniye tekrar ETMEZ.
//     Alandakiler süre boyunca ZEHİR efekti de yer.
//  5) 15 saniye bitince yok olan bloklar ALTTAN YUKARI KATMAN KATMAN eski haline döner
//
//  MUAF listesindeki oyuncular (OyuncuAdi) HİÇBİR ŞEYDEN ETKİLENMEZ:
//     * hasar, zehir, ekran yazısı, olay komutu ve patlama sesi uygulanmaz
//     * (v2) patlama süresince DİRENÇ V (hasar bağışıklığı) ve düşme hasarı sıfırlama alır:
//       çukura düşse de, blok geri gelirken sıkışsa da hasar ALMAZ
//     * (v2) bloklar geri gelirken içinde kalırsa otomatik olarak yukarıdaki boş yere çıkarılır
//
//  NOT: Sandık, fırın, tabela gibi içi/yazısı olan bloklara (tile entity) DOKUNULMAZ,
//  çünkü içeriklerini geri koymak mümkün değil. Bedrock da kırılmaz.
// =====================================================
```
