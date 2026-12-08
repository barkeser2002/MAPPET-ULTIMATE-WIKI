# Script'ten HTTP (c.httpGet, c.httpPost)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](http-2.md)

Script'lerin dış bir https adresine istek atıp cevabı geri almasını sağlar (ör. bir web kancasına olay bildirmek, bir durum sayfasını okumak). Varsayılan olarak kapalıdır; sunucu sahibi izinli alan adlarını ayarlamadan çalışmaz. Kullanan: sunucu sahibi (ayarı yapar) ve harita yapımcısı (script'i yazar).

## Nasıl kullanılır

1. Sunucu sahibi, `scripts.http_allowed_hosts` ayarına izinli alan adlarını virgülle yazar (ör. `api.example.com, *.example.net`).
2. Boş bırakılırsa yardımcı tamamen kapalıdır.
3. Script içinde `c.httpGet(url, callback)` veya `c.httpPost(url, body, contentType, callback)` çağrılır.
4. İstek arka planda gider. Cevap, `callback` fonksiyonuna sunucu thread'inde verilir.
5. Callback'in içinde `response.isOk()`, `response.getBody()` vb. ile sonuç okunur.

Asenkron: `c.httpGet` hemen döner, cevabı beklemez. Sonuç daha sonra callback'te gelir. Script durdurulduysa ya da sunucu kapandıysa callback hiç çağrılmaz.

## Script API

### `httpGet(String url, ScriptObjectMirror callback)` — `IScriptEvent` (`c`)

- `url`: `https://` ile başlayan, izinli alan adında olması gereken adres.
- `callback`: `function (response, c) { ... }` biçiminde fonksiyon. Fonksiyon değilse `IllegalStateException` fırlatılır.
- Dönüş: yok (`void`).
