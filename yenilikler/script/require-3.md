# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](require-2.md) · [sonraki](require-4.md)

Sınırlar:
- Script başına en çok **64 modül** (`ScriptModules.MAX_MODULES`), tüm modüllerin toplam karakteri en çok **4 MiB** (`MAX_CHARS`).
- Aşılırsa script başlamaz: `Mappet: a script can require at most 64 modules`.
- Toplama yalnız metin sabitlerini görür; `require(degisken)` ya da `obj.require(...)` (nokta ile) eşleşmez.

## Döngüsel require

- Modül önbelleğe **çalışmadan önce** girer. Bu yüzden A, B'yi, B de A'yı isterse ikinci `require` eksik kalmış bir `exports` nesnesi döner (A'nın o ana kadar doldurduğu kısım).
- Döngü hata vermez; ancak döngüdeki modül `module.exports` nesnesini yeniden atarsa, döngünün başka tarafı eski (boş) nesneyi görür.
- Çözüm: döngüye giren modüllerde fonksiyonları `module.exports` üzerine ilk satırda ata, `require`'ı fonksiyon içinde kullan.

```js
// a.js
module.exports.ad = 'A';
var b = require('b');          // b, a'nın o anki exports nesnesini alır
module.exports.bAd = b.ad;

// b.js
var a = require('a');          // a henüz bitmemiş; a.ad o anda 'A'
module.exports.ad = 'B';
```

## Yükleme sırası (ScriptLoadOrder)

Sunucu açılışında `ScriptManager.initiateAllScripts` çalışır:

1. Tüm scriptler yüklenir (`load`); global kütüphaneler `globalLibraries` haritasına girer.
2. Yalnız **unique** scriptler başlatılır. Sıra `ScriptLoadOrder.order` ile belirlenir:
   - Önce global kütüphaneler (`globalLibrary = true`), sonra diğerleri.
   - Her grup kendi içinde `TreeSet` ile ad sırasına göre (büyük/küçük harf duyarlı, doğal String sırası).
3. Bir scriptin başlatılması hata verirse o script `reportError` ile kaydedilir, diğerleri devam eder.
