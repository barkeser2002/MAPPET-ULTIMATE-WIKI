# PolatKol.js — üst seviye kod

[← PolatKol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================
//  PolatK1 / PolatK2 komut scripti
//  Giriş fonksiyonu: main
//
//  1. çalışışta  -> /mp event trigger <scripti çalıştıran oyuncu> PolatK1
//  2. çalışışta  -> /mp event trigger <scripti çalıştıran oyuncu> PolatK2
//  3. çalışışta  -> tekrar PolatK1, sonra PolatK2 ... (sırayla devam eder)
//
//  @s yerine scripti çalıştıran oyuncunun ADI otomatik yazılır.
//  Sayaç oyuncunun state'inde tutulur. Başa dönmesini istemiyorsan
//  alttaki TEKRAR değişkenini false yap (2. çalışmadan sonra hiçbir şey yapmaz).
// =====================================================
var TEKRAR = true;                 // true = K1, K2, K1, K2 ... / false = sadece K1 ve K2
var KEY_SAYAC = "polatk_sayac";    // Oyuncu state: kaç kez çalıştı
```
