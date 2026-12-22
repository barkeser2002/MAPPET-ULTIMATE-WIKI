# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](require-3.md) · [sonraki](require-5.md)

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

Not: Sıra yalnız açılış başlatmasını etkiler. Bir scriptin bir modülü ya da global kütüphanesi her zaman başlatma anında okunur; `require` edilen modül, sırası ne olursa olsun, o scriptin kendi motorunda hazır olur.

## Ayarlar ve komutlar

| Anahtar (McLib ayar ekranı) | Tür | Varsayılan | Aralık | Taraf | Kaynak |
|---|---|---|---|---|---|
| `scripts.allow_require` | boolean | `true` | — | sunucu (yapılandırma) | `Mappet.java:507`; metin: `en_US.lang:325`, `tr_TR.lang:325` |

- Kapalıyken (`false`) `require` toplanmaz, `PRELUDE` çalışmaz; `require` tanımsız kalır ve kullanım hatası verir. Ayarın okunduğu yer: `Script.java:152` (`requireAllowed`), her script başlatmasında.
- Açıklama metni (`tr_TR.lang:326`): modüller script başlarken okunur, kütüphaneler gibi denetlenir, değişen modüller için `/mp script reload` gerekir.
