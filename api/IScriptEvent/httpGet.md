# IScriptEvent.httpGet

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void httpGet(String url, ScriptObjectMirror callback)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bir `https://` adresine GET isteği atar; cevap gelince `callback(response, c)` çağrılır. İstek arka planda gider, script beklemez.

Sunucu sahibi alan adını `scripts.http_allowed_hosts` ayarına yazmadıysa ya da 10'dan çok istek bekliyorsa çağrı **hata fırlatır** ve geri çağrı çalışmaz; bağlantı ve süre sorunları ise `getError()` ile gelir. `response` nesnesi: [IScriptHttpResponse](../IScriptHttpResponse/index.md).

## Örnek

```javascript
function main(c)
{
    c.httpGet("https://api.example.com/durum", function (cevap, c)
    {
        if (cevap.isOk()) c.send("Durum: " + cevap.getBody());
        else c.send("İstek başarısız: " + cevap.getStatus() + " " + cevap.getError());
    });
}
```

Ayrıca bak: [Yeni sürüm: HTTP istekleri](../../yenilikler/script/http.md)
