# PolatCiftPortal.js — üst seviye kod

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
                               // 251 = ~4 blok/sn | daha da hızlısı için 250, 249... (255 KULLANMA, havada asılı kalır)
var SUZUL_SURE    = 20;        // süzülme efekti en fazla kaç saniye sürsün (yere inince zaten biter)
var YERE_TICK     = 8;         // üst portaldan çıktıktan en az kaç tick sonra "yere indi mi" bakılsın
var HAVAYA_CIK    = 5;         // hedef yerdeyse başlamadan önce kaç blok havaya çıkarılsın
var LIFT_BEKLE    = 10;        // havaya çıktıktan kaç tick sonra asıl döngü (portallar + iniş) başlasın
var MESAJ_HEDEF   = false;     // true: hedef oyuncuya her geçişte "portal seni çekiyor" mesajı gider
var MESAJ_MESAFE  = 30;        // aktif/deaktif mesajını kaç blok mesafedeki herkes görsün (hedef oyuncuya göre)
var BILDIR_SAHIP  = false;     // true: her geçişte (ve ölünce) sana bilgi mesajı gider
// --- KONUM ---
var PORTAL_GIRIS    = 0.4;       // ayağı alt portalın bu kadar üstüne inince "portala girdi" sayılır
var UST_GIRIS      = 0.9;       // oyuncu üst portalın İÇİNE ışınlanır: ayağı portalın bu kadar altında olur (0.9 = gövdenin ortası portalda)
var ALT_Y         = -1.0;      // alttaki portal: AYAK seviyesine göre (negatif = aşağıda)
var UST_Y         = 5.0;       // üstteki portal: KAFA tepesine göre kaç blok yukarıda
var KAFA_UZUNLUK  = 1.8;       // ayaktan kafa tepesine yükseklik (oyuncu boyu)
// --- GÖRÜNTÜ (portal scriptiyle aynı) ---
var IMG_URL        = "https://i.hizliresim.com/naifn1gj.png";
var KULLANICI_RESMI = true;    // true: hedef oyuncu portal scriptinde resim ayarladıysa onu kullanır ("portal_resim")
var SCALE          = 7.0;      // resim boyutu
```
