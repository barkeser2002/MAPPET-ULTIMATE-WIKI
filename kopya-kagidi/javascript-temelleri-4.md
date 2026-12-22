# Kopya kâğıdı: JavaScript temelleri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](javascript-temelleri-3.md)

## Yazı

`var s = "Elmas Kılıç";` için:

| Yazım | Sonuç |
| --- | --- |
| `s.length` | `11` |
| `s.toLowerCase()`, `s.toUpperCase()` | `"elmas kılıç"`, `"ELMAS KILIÇ"` |
| `s.indexOf("Kılıç")` | `6`; yoksa `-1` |
| `s.substring(0, 5)`, `s.substring(6)` | `"Elmas"`, `"Kılıç"` |
| `s.charAt(0)` | `"E"` |
| `s.split(" ")` | `["Elmas", "Kılıç"]` |
| `s.replace("Elmas", "Demir")` | `"Demir Kılıç"`, yalnızca ilkini değiştirir |
| `s.replace(/a/g, "o")` | Hepsini değiştirir |
| `"  a b ".trim()` | `"a b"` |
| `"a\nb"`, `"\"a\""` | Satır sonu, yazı içinde tırnak |

## Sayı ve Math

| Yazım | Sonuç |
| --- | --- |
| `Math.floor(3.7)`, `Math.floor(-3.2)` | `3`, `-4` |
| `Math.round(3.5)`, `Math.ceil(3.1)` | `4`, `4` |
| `Math.abs(-5)`, `Math.sqrt(9)`, `Math.pow(2, 3)` | `5`, `3`, `8` |
| `Math.min(4, 9)`, `Math.max(4, 9)` | `4`, `9` |
| `Math.random()` | 0 ile 1 arası; 1 hiç gelmez |
| `Math.floor(Math.random() * 6) + 1` | 1 ile 6 arası zar |
| `parseInt("12 blok", 10)`, `parseFloat("2.5")` | `12`, `2.5` |
| `parseInt("elma", 10)` | `NaN`; `isNaN(x)` ile sına |
| `(3.14159).toFixed(2)` | `"3.14"`, sonuç yazıdır |
| `0.1 + 0.2` | `0.30000000000000004`; gösterirken yuvarla |

Kopyalanacak küçük fonksiyonlar: [hazır fonksiyonlar](hazir-fonksiyonlar.md). Bozuk satırdan hataya: [hatalı, mesajı, doğrusu](../sss/hatali-dogru.md).
