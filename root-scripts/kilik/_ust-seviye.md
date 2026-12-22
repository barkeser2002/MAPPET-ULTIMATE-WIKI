# kilik.js — üst seviye kod

[← kilik.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  MORPH KAYIT + MORF SECICI (Mappet 1.12.2)  - TEK SCRIPT
//
//  GIRIS FONKSIYONLARI (Mappet tetikleyicileri):
//    main          -> Script calistirilinca "Kimin Morfuna Donusmek Istiyorsun?" GUI'si acilir
//    oyuncuGirdi   -> Player Login'e bagla   (oyuncunun morf kaydi baslar)
//    oyuncuCikti   -> Player Logout'a bagla  (oyuncunun kaydi durur)
//
//  Her oyuncunun morf degisimleri kaydedilir (mh_* state'leri, Morph Geri Al scripti okur).
//  Her oyuncunun SON morfu sunucu genelinde de tutulur: cevrimdisi olsa bile
//  GUI'de gosterilir ve "Don" ile senin karakterin o morfa doner.
// =====================================================
// =====================================================
//  MORPH KAYIT - Script 1/2 (Mappet 1.12.2)  [v5 - OYUNCU BASINA, GIRINCE ACILIR / CIKINCA DURUR]
//
//  * Bir oyuncu sunucuya GIRINCE sadece O oyuncunun morph degisimleri kaydedilmeye baslar.
//  * O oyuncu CIKINCA sadece onun kaydi durur (ve istersen gecmisi silinir).
//  * Mesaj yok, kimseye bildirim gitmez.
//  * Her oyuncunun kendi donguleri vardir; biri durunca digerleri etkilenmez.
//  * Gecmis oyuncunun kendi state'inde tutulur (mh_*); "Morph Geri Al" (Script 2) bunlari okur.
//
//  MAPPET'TE BAGLAMAN GEREKENLER (tetikleyici -> bu script):
//    Player Login   -> fonksiyon: oyuncuGirdi
//    Player Logout  -> fonksiyon: oyuncuCikti
//  (Tetikleyicide "subject" girip/cikan oyuncu olmali; Mappet'te oyle gelir.)
//  Istege bagli: scripti elle (main) calistiran kisinin kaydini baslatir.
// =====================================================
var KONTROL_TICK = 4;            // Kac tick'te bir kontrol (4 = saniyede 5)
```
