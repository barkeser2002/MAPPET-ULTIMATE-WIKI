# Script'ten HTTP (c.httpGet, c.httpPost)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](http.md) · [sonraki](http-3.md)

### `httpPost(String url, String body, String contentType, ScriptObjectMirror callback)` — `IScriptEvent` (`c`)

- `url`: `httpGet` ile aynı kurallar.
- `body`: UTF-8 metin olarak gönderilir. `null` ise boş gönderilir. Boyut `scripts.http_max_kb` değerini aşarsa istek reddedilir.
- `contentType`: ör. `"application/json"`. Boş ya da `null` ise `text/plain; charset=utf-8` kullanılır. Satır sonu içeriyorsa ya da 200 karakterden uzunsa reddedilir.
- `callback`: `httpGet` ile aynı.
- Dönüş: yok (`void`).

### Callback imzası

`callback(IScriptHttpResponse response, IScriptEvent c)`. İkinci parametre, isteği yapan script'in bağlamının kopyasıdır (`c.send(...)` gibi çağrılar bu bağlamla çalışır). Bu `c` script adı taşımaz: `c.getScript()` boş döner ve `c.getStorage()` hata verir. Depolama gerekiyorsa istekten önce `var storage = c.getStorage();` ile al ve callback içinde o değişkeni kullan.

### `IScriptHttpResponse` — callback'in `response` parametresi

| Metot | Dönüş | Açıklama |
|---|---|---|
| `getUrl()` | `String` | İstenen adres (verildiği gibi, baştaki/sondaki boşluklar kırpılmış). |
| `getStatus()` | `int` | HTTP durum kodu (200, 404...). Cevap alınamadıysa `0`. Yönlendirme takip edilmez: 301/302 olduğu gibi döner, yeni adres `getHeader("Location")` içindedir. |
| `isOk()` | `boolean` | Durum 2xx ise `true`. |
| `getBody()` | `String` | Cevap gövdesi, UTF-8. Yoksa `""`. Durum 400 ve üstü olsa da gövde okunur. |
| `getHeader(String name)` | `String` | Başlık değeri; ad büyük/küçük harf duyarsız. Birden fazla değer varsa ilki. Yoksa `""`. |
| `getError()` | `String` | Cevap alınamadıysa neden (bağlanamadı, süre doldu, gövde çok büyük, adres özel ağa çıktı vb.). Sunucu bir cevap verdiyse (durum ne olursa olsun) `""`. |
