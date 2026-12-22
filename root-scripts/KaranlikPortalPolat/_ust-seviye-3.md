# KaranlikPortalPolat.js — üst seviye kod

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var MAKS_BUTON     = 12;     // menüdeki en fazla buton (hazır + özel)
var SAHIP_ADI      = "OyuncuAdi"; // Düzenleme yetkisi olan kişi (büyük/küçük harf fark etmez). Boş bırakma!
var YETKILILER     = [];     // Sahibin yanında düzenleme yetkisi verdiğin diğer oyuncular. Örn: ["Ali", "Veli"]
// "Düzenle" butonunu HERKES görür: herkes KENDİNE AİT butonlar ve KENDİ portal resmini ayarlar.
// Kişisel butonlar sadece o oyuncuda görünür ve oyuncunun KENDİ yetkisiyle çalışır.
// Sahip + yetkililer ayrıca "Herkese göster" kutusuyla GENEL buton ekleyebilir (sunucu yetkisiyle çalışır).
var KISISEL_MAKS   = 6;      // her oyuncu en fazla kaç kişisel buton ekleyebilir
var KREDI_YAZISI   = "Bu Scripti Polat Yaptı - İyi RP'ler Dileriz";  // ekranın en üstünde ortada görünür
// --- PORTAL ---
var PORTAL_SURE    = 600;    // hedef portalı kaç tick açık kalsın (20 tick = 1 sn)
var TEMAS_YARICAP  = 1.6;    // portalın yatay temas yarıçapı (blok)
var TEMAS_DIKEY    = 0.6;    // portal yüksekliğine ne kadar yakınken "değdi" sayılsın
var DURATION       = 300;    // shift'siz (sadece görsel) efekt kaç tick sürsün
// --- VARIŞ PORTALI (ışınlandıktan sonra vardığın yerde açılan, İŞLEVSİZ görsel portal) ---
var VARIS_PORTALI       = true;  // true: vardığın yerde aynı portal görsel olarak açılır
var VARIS_PORTAL_SURE   = 200;   // varış portalı kaç tick açık kalsın (200 = 10 sn)
var VARIS_USTU          = 5;     // varış portalı kafanın kaç blok ÜSTÜNDE olsun (yerde istersen -1.7)
var VARIS_BEKLEME_TICK  = 5;     // ışınlanmanın olup olmadığı kaç tick'te bir kontrol edilsin
```
