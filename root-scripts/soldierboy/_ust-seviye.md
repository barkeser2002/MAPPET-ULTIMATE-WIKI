# soldierboy.js — üst seviye kod

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   SOLDIER BOY - NUKLEER ENERJI SALINIMI + BILESIK V'YI YOK ETME  (Mappet Script)  v1.0
//
//   1) RADYASYON DEPOSU : gogsunde radyasyon biriktirirsin (SARJ). Geiger sayaci hizlanir, gogsun parlar.
//   2) NUKLEER SALINIM  : depolanan radyasyonu gogsunden devasa bir PATLAMA DALGASI olarak salar:
//                         implozyon -> beyaz flas -> genisleyen sok dalgasi -> MANTAR BULUTU -> radyoaktif serpinti.
//                         Dalga cevresindeki canlilari savurur, yakar, radyasyonla zehirler ve BINALARI YERLE BIR EDER
//                         (silindirik yikim + krater; bolge korumasi ve ac/kapat ayari var).
//   3) BILESIK V YOK ETME (GUC SIFIRLAMA): dalga SUPERLERE degince kanlarindaki Bilesik V yanar:
//                         guclerinin kalici olarak elinden alinir, siradan insana donusurler.
//                         (yoneticiler "Superler" sekmesinden geri verebilir)
//
//   NASIL "GUC ALINIR"? Her sup er icin su isaretler konur:  cv_yok = 1  (kalici)
//     - Diger Leetha/Knull/Zihin Tasi/Necroplasm/Kaos/Energy Beam scriptleri bu isareti gorunce
//       "yetkin yok" der (bu scriptler guncellendi). Kendi eski scriptlerin icin AYAR.ekKomutlar kullan.
//     - AYAR.gucAnahtarlari listesindeki state'ler (enerji, aura, ...) sifirlanir.
//     - Pozitif iksir etkileri temizlenir (hiz, guc, yenilenme ...).
//
//   Script adi Mappet panelinde "soldier_boy" olmali (sonuna .js yazma).
//
//   BAGLANTILAR (Mappet esya olaylari / tuslar)
//   --------------------------------------
//   main        -> GUI (reaktor, superler, ayarlar, rehber)
//   sarj        -> radyasyon sarjini baslat / durdur
```
