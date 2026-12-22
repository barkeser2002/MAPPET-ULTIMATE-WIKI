# seismic2.js — üst seviye kod

[← seismic2.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
function main(c)
{
    // Code...
    var s = c.getSubject();
}
/*
 * MAPPET 1.12.2 - "Nükleer Patlama" Scripti (JavaScript / Nashorn ES5)
 * ---------------------------------------------------------------
 * Ne yapıyor:
 *  1) Karakterin tam altında (merkez = karakterin bulunduğu nokta) büyük bir
 *     patlama meydana gelir: yatayda 50 blok çap, dikeyde 30 blok uzunluk
 *     (elips/küre şeklinde bir alan).
 *  2) Patlama anında, alan içindeki tüm canlılar 200 hasar alır ve
 *     merkezden dışa + yukarı doğru fırlatılır.
 *  3) Büyük ve güçlü patlama sesleri çalar (birkaç ses üst üste bindirilir).
 *  4) Bloklar, mantar bulutu hissi vermesi için merkezden dışa doğru
 *     katman katman (aşağı ve yukarı aynı anda) kaldırılır; her katmanda
 *     duman/bulut parçacıkları eşlik eder.
 *  5) Tam 2 dakika (2400 tick) sonra, kaldırılan TÜM bloklar patlamadan
 *     önceki haline otomatik olarak geri döner.
 *
 * Kurulum:
 *  - Bu dosyayı world/mappet/scripts/ klasörüne "nukleer_patlama.js" gibi bir
 *    isimle koyun (ya da oyun içi Mappet dashboard > Scripts panelinden yeni
 *    script oluşturup içine yapıştırın).
 *  - Bir item sağ-tık tetikleyicisine, bir komut bloğuna ya da
 *    "/mp script exec <oyuncu> nukleer_patlama" komutuna bağlayın.
 *
 * ÖNEMLİ - PERFORMANS UYARISI:
 *  Bu ayarlarla (50 çap x 30 yükseklik) yaklaşık 35.000-40.000 blok
 *  kaldırılıp saklanıyor. Bu, zayıf sunucularda kısa süreli bir TPS
 *  düşüşüne sebep olabilir. Sorun yaşarsanız RADIUS_H / RADIUS_V
 *  değerlerini düşürün ya da LAYER_DELAY'i artırarak işlemi daha fazla
 *  tick'e yayın.
 *
```
