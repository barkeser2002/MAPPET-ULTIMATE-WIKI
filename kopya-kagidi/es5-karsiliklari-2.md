# Kopya kâğıdı: ES5 karşılıkları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](es5-karsiliklari.md)

## Sayı

| Çalışmaz | Karşılığı |
| --- | --- |
| `Math.sign(x)` | `x > 0 ? 1 : (x < 0 ? -1 : 0)` |
| `Math.trunc(x)` | `x < 0 ? Math.ceil(x) : Math.floor(x)` |
| `Math.hypot(a, b)` | `Math.sqrt(a * a + b * b)` |
| `Number.isInteger(x)` | `Math.floor(x) === x` |
| `Number.parseInt(s)` | `parseInt(s, 10)` |
| `2 ** 3` | `Math.pow(2, 3)` |

## Var olanlar

Şunlar ES5'te vardır ve çalışır: `JSON.parse`, `JSON.stringify`, `Date.now`, `Object.keys`, `Array.isArray`, `forEach`, `map`, `filter`, `reduce`, `some`, `every`, `indexOf`, `sort`, `slice`, `splice`, `trim`, `bind`, `try/catch`.

`let` ve `const` Mappet'in yeni sürümünde çalışır, eskisinde sözdizimi hatasıdır. Bu wiki her sürümde açılsın diye `var` kullanır.

`console.log` yoktur. Sunucu günlüğüne `mappet.getLogger().info("...")`, kendine `p.send("...")` ile yaz.

Java listesi dizi değildir: uzunluğu ve sırayla okuma çalışır ama `filter`, `map`, `push` yoktur ([hata avı H7](../calismalar/hata-avi/java-listesi.md)). Öteki kurallar: [Nashorn kuralları](../rehberler/temeller/nashorn-kurallari.md).
