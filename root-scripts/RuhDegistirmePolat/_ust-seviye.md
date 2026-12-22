# RuhDegistirmePolat.js — üst seviye kod

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   TAKAS  -  İki Oyuncunun Envanter ve Görünüm (Morph) Değişimi  v2.1
//   Mappet 0.9 / Minecraft 1.12.2
//
//   KULLANIM
//   --------
//   1) 20 blok içindeki 1. kişiye bak -> scripti çalıştır  (1. kişi seçilir)
//   2) 2. kişiye bak -> scripti tekrar çalıştır             (2. kişi seçilir)
//   3) İki oyuncu YAKALANIR: hiç hareket edemezler (yürüme, zıplama, uçma
//      kilitlenir). Script onları birbirine doğru yürütür; belirlenen süre
//      içinde yaklaşamazlarsa ZORLA yan yana ışınlanır.
//      Birbirine DEĞMELERİ GEREKMEZ: aralarındaki mesafe 1 blok veya daha az
//      olduğu anda 3 saniyelik sayaç başlar. Sayaç dolunca:
//        - tüm envanterleri (zırh ve off-hand dahil) birbirine geçer,
//        - morph'ları (görünümleri) birbirine geçer.
//   4) ESKİ HALİNE DÖNDÜRMEK için aynı işlemi aynı iki kişiyle tekrar yap:
//      sırayla ikisine bak, yakalanıp 3 sn yakınlıktan sonra her şey geri takas
//      edilir. (Aynı takas ikinci kez uygulanır, eşya kaybolmaz/çoğalmaz.)
//
//   Eğilerek (sneak) çalıştırırsan: seçimi ve çalışan takası iptal eder
//   (yakalanan oyuncular serbest kalır).
//
//   KURULUM: Mappet'te bir eşyaya / tuşa / komuta bağla, fonksiyon adı "main".
//   ÖNERİLEN: "takasGiris" fonksiyonunu oyuncu girişi tetikleyicisine bağla.
//   Takas sırasında biri oyundan çıkarsa kilitli kalan yürüme/uçma hızını,
//   o kişi tekrar girince sıfırlar.
// =====================================================================
var AYAR = {
```
