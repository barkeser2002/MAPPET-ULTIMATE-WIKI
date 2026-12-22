# seismic.js — üst seviye kod

[← seismic.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_ust-seviye-2.md)

```javascript
function main(c)
{
    // Code...
    var s = c.getSubject();
}
/*
 * MAPPET 1.12.2 - "Yarık Açma" Scripti (JavaScript / Nashorn ES5)
 * ------------------------------------------------------------
 * Ne yapıyor:
 *  1) Oyuncunun baktığı yöne doğru, en fazla 20 blok ileri giden bir yarık açılır.
 *  2) Yarık 6 blok derinliğindedir.
 *  3) Yarık blok blok (sütun sütun), yavaşça açılır; her sütun açılırken
 *     patlama parçacığı + patlama sesi oynatılır.
 *  4) Açılan sütunun üstünde duran herhangi bir canlı (mob/oyuncu), yarıktan
 *     uzağa ve yukarı doğru fırlatılır ve DAMAGE kadar hasar alır.
 *  5) Her sütun, açılışından 15 saniye sonra patlamadan önceki bloklarıyla
 *     otomatik olarak eski haline getirilir.
 *
 * Kurulum:
 *  - Bu dosyayı world/mappet/scripts/ klasörüne "yarik.js" gibi bir isimle koyun
 *    (ya da direkt oyun içi Mappet dashboard > Scripts panelinden yeni script
 *    oluşturup içine yapıştırın).
 *  - Bir item sağ-tık tetikleyicisine, bir NPC diyalog aksiyonuna ya da
 *    "/mp script exec <oyuncu> yarik" komutuna bağlayın.
 *  - Betik tetiklendiğinde c.getSubject()'ın bir oyuncu/canlı olması gerekir.
 *
 * NOT: Mappet'in scripting API'si sürümden sürüme küçük farklılıklar
 * gösterebilir (özellikle getEntities ve playSound'un parametre sırası).
 * Eğer bir satır hata verirse, oyun içi Mappet dashboard > Scripts >
 * "?" (dökümantasyon) panelinden ilgili fonksiyonun güncel imzasını
 * kontrol edip o satırı ona göre düzeltin.
 */
// ==================== AYARLAR ====================
var MAX_LENGTH    = 120;    // yarığın gidebileceği en fazla blok sayısı
```
