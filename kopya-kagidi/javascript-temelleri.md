# Kopya kâğıdı: JavaScript temelleri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](javascript-temelleri-2.md)

Mappet scriptinde en çok kullanılan JavaScript, sonuçlarıyla birlikte. Hiç kod yazmadıysan önce [ilk adımlar](../calismalar/ilk-adimlar/index.md) derslerini yap; bu sayfa hatırlatma içindir. Yeni yazımların karşılığı: [ES5 karşılıkları](es5-karsiliklari.md).

## Değerler

| Yazım | Tür | Not |
| --- | --- | --- |
| `5`, `2.5`, `-3` | sayı | Ondalık ayırıcı noktadır. |
| `"elmas"`, `'elmas'` | yazı | İki tırnak da olur; açılan kapanmalı. |
| `true`, `false` | doğru, yanlış | Koşulların sonucu. |
| `null` | boş | "Aradım, yok." Mappet çağrıları çoğu zaman bunu verir. |
| `undefined` | tanımsız | Değer hiç verilmemiş. |
| `[1, 2, 3]` | dizi | Sıralı liste, ilk eleman 0 numara. |
| `{ ad: "Zindan", can: 40 }` | nesne | Adlı alanlar. |

Koşulda **yanlış** sayılanlar: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Geri kalan her şey doğrudur; boş dizi, boş nesne ve `"0"` da.

## İşaretler

| Yazım | Sonuç |
| --- | --- |
| `7 / 2`, `7 % 2` | `3.5`, `1` (kalan) |
| `"Can: " + 5` | `"Can: 5"` |
| `"5" + 1`, `"5" - 1` | `"51"`, `4` |
| `a === b`, `a !== b` | Eşit mi, farklı mı. Tek `=` atamadır. |
| `a && b` | İkisi de doğruysa |
| `!a` | Tersi |
| `n++`, `n += 5`, `s += "x"` | 1 ekle, 5 ekle, sona yazı ekle |
| `can > 10 ? "iyi" : "kötü"` | Koşula göre iki değerden biri |

"Veya" iki dikey çizgidir ve varsayılan değer vermekte de kullanılır:

```javascript
var ad = c.getValue("ad") || "bilinmiyor";      // değer yoksa ikincisi
```
