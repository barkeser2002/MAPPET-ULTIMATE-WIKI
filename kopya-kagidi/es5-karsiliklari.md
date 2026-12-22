# Kopya kâğıdı: ES5 karşılıkları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](es5-karsiliklari-2.md)

Mappet scriptleri Java 8'in Nashorn motorunda ES5 ile çalışır. İnternetteki örneklerin ve yapay zekâ çıktılarının çoğu yeni yazımla gelir; script o satırda yüklenmez. Belirtisi: [hata avı H1](../calismalar/hata-avi/es6-sozdizimi.md).

## Sözdizimi

| Çalışmaz | Karşılığı |
| --- | --- |
| `let x = 1; const y = 2;` (eski sürüm) | `var x = 1; var y = 2;` |
| `(a) => a * 2` | `function (a) { return a * 2; }` |
| `` `Merhaba ${ad}` `` | `"Merhaba " + ad` |
| `function f(a = 5)` | `function f(a) { if (a === undefined) a = 5; }` |
| `var { x, y } = pos;` | `var x = pos.x, y = pos.y;` |
| `for (var e of dizi)` | `for (var i = 0; i < dizi.length; i++)` |
| `[...a, ...b]` | `a.concat(b)` |
| `Math.max(...dizi)` | `Math.max.apply(null, dizi)` |
| `{ ad, yas }` | `{ ad: ad, yas: yas }` |
| `class Sayac { ... }` | Fonksiyon ve düz nesne |
| `async`, `await`, `Promise`, `setTimeout` | `c.scheduleScript` |

## Dizgi

| Çalışmaz | Karşılığı |
| --- | --- |
| `s.includes("a")` | `s.indexOf("a") !== -1` |
| `s.startsWith("a")` | `s.indexOf("a") === 0` |
| `s.endsWith(".js")` | `s.slice(-3) === ".js"` |
| `s.repeat(3)` | `new Array(3 + 1).join(s)` |
| `s.padStart(2, "0")` | `("0" + s).slice(-2)` |
| `s.replaceAll("a", "b")` | `s.split("a").join("b")` |

## Dizi ve nesne

| Çalışmaz | Karşılığı |
| --- | --- |
| `dizi.includes(x)` | `dizi.indexOf(x) !== -1` |
| `dizi.find(f)` | `dizi.filter(f)[0]` |
| `dizi.findIndex(f)` | `for` döngüsü |
| `Array.from(javaListesi)` | `Java.from(javaListesi)` |
| `Object.assign(a, b)` | `for (var k in b) a[k] = b[k];` |
| `Object.values(o)` | `Object.keys(o).map(function (k) { return o[k]; })` |
| `Object.entries(o)` | `Object.keys(o)` ile gezip `o[k]` okuma |
| `new Map()`, `new Set()` | Düz nesne: `var m = {}; m[anahtar] = deger;` |
