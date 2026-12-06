# Rehber: Java.type: Java sınıfı kullanma

[← Java sınıfları ve oyun içi nesneler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](java-type.md)

- Java metni JavaScript metni değildir. `p.getName() === "Ali"` çoğu zaman çalışır ama `switch`, `indexOf` ve nesne anahtarı olarak kullanımda şaşırtır. Alır almaz çevir: `String(p.getName())`.
- Java sayıları da sarılı gelebilir. Karşılaştırmadan ve JSON'a yazmadan önce `Number(...)` kullan.
- Java listelerinin uzunluğu `size()`, elemanı `get(i)` ile alınır. Mappet'in döndürdüğü listelerde `length` ve `[i]` de çalışır, ama `map`, `filter`, `slice` gibi dizi yöntemleri yoktur. Gerekirse gerçek diziye çevir: `var dizi = Java.from(liste);`
- Java dizisi isteyen yöntemlere JavaScript dizisi verme: `Java.to([1.0, 2.0, 3.0], "double[]")`.
- `null` ve `undefined` ayrıdır. Java yöntemi `null` döndürür, eksik JavaScript alanı `undefined` verir. İkisini birden sınamak için `v == null` (çift eşittir) ya da açık yaz: `v === null || v === undefined`.

Benzersiz kimlik üretme (`phaseherobrinewhitegoku.js`): döngü kimliği ya da oturum kimliği için rastgele sayı yerine UUID kullanılır; çakışma olasılığı yoktur.

```javascript
var token = String(Java.type("java.util.UUID").randomUUID());
```

Dikkat edilecekler:

- `Java.type` çağrısını döngünün dışına al; sınıfı bir kez al, değişkende tut.
- API'de karşılığı olan işi Java ile yapma. API çağrıları sürüm değişikliklerinden etkilenmez, doğrudan Java erişimi etkilenir.
- Nashorn kuralları (ok işlevi yok, `let` yok) için bkz. [Nashorn kuralları](../temeller/nashorn-kurallari.md).

Kaynak scriptler: `rekaell.js`, `phaseherobrinewhitegoku.js`, `portalgunwhiteezoic.js`, `sdaw.js`, `amasyalilokasyon.js`, `kilik.js`
