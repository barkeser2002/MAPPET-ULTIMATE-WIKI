# arkayatp.js — üst seviye kod

[← arkayatp.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  ARKAYA IŞINLAN (Mappet 1.12.2)
//  Giriş: main
//
//  30 blok içindeki, baktığın oyuncunun HEMEN ARKASINA ışınlanırsın ve ona dönük bakarsın.
//  Sohbete hiçbir yazı yazmaz. 30 bloktan uzaktaki ya da bakmadığın bir oyuncuda hiçbir şey olmaz.
// =====================================================
var MESAFE = 1.5;         // hedefin arkasında kaç blok uzakta duracaksın
var TARAMA = 30;          // bakılan oyuncu en fazla kaç blok uzakta olabilir (bu mesafeden uzaksa script çalışmaz)
var YUKSEKLIK_FARKI = 0;  // hedefin yüksekliğine eklenecek değer (0 = aynı seviye)
```
