# HasarAlmamaPolat.js — üst seviye kod

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================
//  ARKAYA GEÇME - Mappet Script (v3, tetikleyicisiz)
//
//  Bir oyuncu sana VURABİLECEK konuma gelip sana nişan aldığı AN
//  (daha tıklayıp vurmadan ÖNCE) onun tam arkasına ışınlanırsın.
//
//  YENİ (v3) - MERMİDEN KAÇMA: Sana doğru gelen ok ya da atılan herhangi bir
//  şey (ok, kar topu, yumurta, ender incisi, iksir, ateş topu, büyü mermisi...)
//  seni vuracak gibiyse, vurmadan ÖNCE otomatik olarak YANA kaçarsın.
//  Mermi her tick yörüngesinden hesaplanır: sana yaklaşıp isabet edecekse
//  mermiye dik yönde MERMI_MESAFE blok yana ışınlanırsın (duvarın içine
//  ya da boşluğa kaçmaz, boş taraf yoksa kaçmaz).
//
//  YENİ (v4) - SEN VURURSUN, O VURAMAZ: Birinin arkasına geçince KORUMA_SURE_TICK
//  boyunca hasar almazsın (Direnç V = %100 hasar engeli). Bu sürede O sana vuramaz
//  ama SEN ona vurmaya devam edersin; süre bitince koruma kalkar.
//
//  Kurulum: Scripti çalıştır (fonksiyon "main") -> özellik açılır.
//  Tekrar çalıştırırsan kapanır. Başka bir şey bağlamana gerek yok.
//
//  NASIL ALGILIYOR: Mappet'te "vuruş gerçekleşmeden önce" çalışan bir olay
//  doğrulanamadığı için, her tick sana yakın oyuncuların bakış yönüne
//  bakılır. Biri ERISIM mesafesi içinde seni nişan alırsa (yani vurabilecek
//  hâle gelirse) arkasına geçilir. Bu, vuruştan öncedir ama kişi sadece sana
//  bakıyorsa da tetiklenir; art arda ışınlanmayı BEKLEME_MS engeller.
// =====================================================
```
