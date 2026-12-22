# KaranlikPortalPolat.js — üst seviye kod

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
// ============================================================================
//  IMPACT MORPH + PORTAL IŞINLANMA MENÜSÜ
// ----------------------------------------------------------------------------
//  * Scripti açınca (SHIFT'e basmana gerek yok): "Hangi evrene gitmek istiyorsun?"
//    menüsü gelir. Eski davranışa dönmek için SHIFT_GEREKLI = true yap.
//     Butona basınca kafanın üstünde yatay dönen bir PORTAL açılır.
//    Portala DEĞDİĞİN anda butonun komutu senin adına çalışır (/warp ...).
//  * YENİ: Işınlanıp VARDIĞIN yerde aynı portal görsel olarak açılır.
//    Bu varış portalı İŞLEVSİZDİR: hiçbir yere ışınlamaz, sadece görüntüdür.
//    Kapatmak için VARIS_PORTALI = false yap.
//  * YENİ - SÜZÜLEREK İNİŞ: Işınlanıp vardığında varış portalı kafanın üstünde açılır,
//    sen portalın içinden başlayıp YAVAŞÇA aşağı süzülürsün (hasar almazsın, yere
//    inince biter). Kapatmak için SUZUL_ACIK = false yap.
//  * YENİ - CHAT KOMUTU: Sohbete  portal! isim  yaz, o portal açılır (butona basmışsın gibi).
//      portal! 1545Koy      portal! (303Mekan)      portal! konsey (baş harfler yeter)
//      portal!              -> kullanabileceğin portal isimlerini listeler
//    "Düzenle"den sonradan eklediğin butonlar da otomatik çalışır.
//    KURULUM: Mappet'te "Chat" tetikleyicisine bu scripti bağla, fonksiyon adı "chat"
//    (ya da "main" bırakabilirsin; main sohbet mesajını kendisi ayırt eder).
//  * YENİ - OYUNCUYA IŞINLAN: Menüdeki "Oyuncuya Işınlan" butonu ya da sohbette
//      portal! oyuncu Ali        (portal! oyuncu -> çevrimiçi oyuncuları listeler)
```
