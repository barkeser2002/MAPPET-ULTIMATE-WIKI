# Kopya kâğıdı: JavaScript temelleri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](javascript-temelleri-2.md) · [sonraki](javascript-temelleri-4.md)

## Dizi

`var d = ["taş", "kum", "cam"];` için:

| Yazım | Sonuç |
| --- | --- |
| `d[0]`, `d[d.length - 1]` | `"taş"`, `"cam"` |
| `d[9]` | `undefined` |
| `d.length` | `3` |
| `d.push("buz")` | Sona ekler |
| `d.pop()`, `d.shift()` | Sondan, baştan çıkarır ve verir |
| `d.indexOf("kum")` | `1`; yoksa `-1` |
| `d.slice(0, 2)` | `["taş", "kum"]`, `d` değişmez |
| `d.splice(1, 1)` | 1. sıradakini siler, `d` değişir |
| `d.join(", ")` | `"taş, kum, cam"` |
| `d.reverse()` | Yerinde ters çevirir |
| `d.sort(function (a, b) { return a - b; })` | Sayıları küçükten büyüğe dizer |
| `d.concat(["buz"])` | Birleşmiş yeni dizi |

```javascript
d.forEach(function (ad, i) { p.send(i + ": " + ad); });

var ikiKat = [1, 2, 3].map(function (n) { return n * 2; });        // [2, 4, 6]
var buyukler = [4, 9, 12].filter(function (n) { return n > 5; });  // [9, 12]
```

Mappet'in verdiği listeler (`getAllPlayers`, `getEntities`) dizi değil Java listesidir: `liste.size()` ve `liste.get(i)` ile gezilir ([hata avı H7](../calismalar/hata-avi/java-listesi.md)).

## Nesne

```javascript
var oyuncu = { ad: "Ali", puan: 10 };

oyuncu.puan += 5;                       // 15
oyuncu["takim"] = "mavi";               // adı değişkenden gelen alan için köşeli parantez
delete oyuncu.takim;

oyuncu.hasOwnProperty("puan");          // true
oyuncu.seviye;                          // undefined, hata değil
Object.keys(oyuncu);                    // ["ad", "puan"]

for (var k in oyuncu) p.send(k + " = " + oyuncu[k]);
```

`undefined` üzerinden devam etmek hatadır: `oyuncu.takim.renk` satırı `Cannot read property "renk" from undefined` verir.
