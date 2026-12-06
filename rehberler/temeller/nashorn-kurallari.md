# Rehber: Nashorn (ES5) kuralları

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Mappet scriptleri Java 8 ile gelen Nashorn motorunda çalışır. Nashorn ES5 konuşur:

- `let`, `const`, ok fonksiyonu (`=>`), şablon dizgisi, `class` kullanılmaz. Hepsi `var` ve `function` ile yazılır.
- `Array.prototype` yardımcıları (`indexOf`, `map`, `filter`, `forEach`) ve `JSON` vardır.
- `Date.now()` çalışır; bekleme süresi hesaplarında kullanılır.

Java'dan dönen listeler JavaScript dizisi değildir. `world.getEntities(...)` ve `server.getAllPlayers()` Java `List` döndürür; güvenli erişim `size()` ve `get(i)` iledir:

```javascript
function listeBoy(l)
{
    if (l === null || l === undefined) return 0;

    return (typeof l.size === "function") ? l.size() : l.length;
}

function listeAl(l, i)
{
    return (typeof l.get === "function") ? l.get(i) : l[i];
}
```

Bu iki yardımcı hem Java listesiyle hem JavaScript dizisiyle çalışır. Nashorn'a özgü `for each (var e in liste)` döngüsü de Java listelerinde gezinir (`sandikbypolat.js`).

Java String ile JavaScript dizgisi her zaman aynı davranmaz. İsim, state ve arayüz değerlerini karşılaştırmadan önce `String(...)` ile çevir:

```javascript
var son = String(ctx.getLast() || "");
var ad = String(p.getName());
```

Sayı bekleyen Java yöntemlerine tam sayı gönder. Çizim çağrıları `int` ister; `arcade.js` bu yüzden bütün koordinatları `Math.round` içinden geçiren `R`, `GR`, `TX` sarmalayıcılarını kullanır, bkz. [renk ve çizim yardımcıları](../grafik/renk-yardimcilari.md).

Türkçe karakterler dosya kodlaması bozulursa soru işaretine döner. Uzun ömürlü scriptlerde metinleri `\u` koduyla yazmak (`"Başla"`) kodlamadan bağımsız çalışır; `2048.js` ve `arcade.js` bu yolu kullanır.

Kaynak scriptler: `arcade.js`, `SuperDuyma.js`, `KaranlikKollar.js`, `sandikbypolat.js`, `2048.js`
