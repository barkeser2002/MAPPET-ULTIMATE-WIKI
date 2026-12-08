# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](require.md) · [sonraki](require-3.md)

| Konu | Davranış (koddan) |
|---|---|
| Eksik modül | Dosya yoksa ya da `.js` değilse `require` hatası verir: `require: module '...' not found. ...` |
| Hata | Modül çalışırken hata olursa önbellek temizlenir ve hata yeniden fırlatılır. |

## Script API

Bu bölümde yeni bir `c.` ya da `mappet.` metodu yoktur. `require` JavaScript'in genel fonksiyonudur (Mappet ön eki `__mappet_define` yalnız içeride kullanılır).

### `require(String id)` — genel fonksiyon (JS)

- `id`: modül adı; yalnız metin sabiti olarak yazılmalıdır. Kök dizine göre göreli yol kabul eder; `..` kabul edilmez, nokta içeren adlar reddedilir (`ScriptModules.key`).
- Dönüş: modülün `module.exports` değeri.
- Ad 128 karakterden uzunsa, boş segment içeriyorsa ya da `. \ : * ? " < > |` karakterlerinden birini içeriyorsa modül sayılmaz.

```js
var sabit = require('lib/sabitler');
var yardim = require('./lib/yardim.js');
```

## Yükleme ve toplama

Script başlatılırken (`Script.start`, `processModules`):

1. Global kütüphaneler ve scriptin kendi kütüphaneleri birleştirilip kod başına eklenir (eski "kütüphane" özelliği, aşağıya bak).
2. `scripts.allow_require` açıksa, birleşik kodda ve modüllerde bulunan tüm `require('...')` metin sabitleri `ScriptModules.collect` ile toplanır. Toplama sırası: bulunma sırası, tekrarsız, kendi scripti hariç.
3. Her modül, kütüphane gibi `ScriptIntegrityGate.check(ad, true)` ile denetlenir (bütünlük listesi, imza taraması).
4. Her modül `__mappet_define("ad", function (module, exports, require) { ... });` biçiminde sarılıp kodun önüne eklenir.
5. Önce `PRELUDE` (`require` tanımı) çalışır, sonra scriptin kodu, en sonda `CLEANUP` ile `__mappet_define` silinir. Kayıt yalnız başlatma sırasında mümkündür.
