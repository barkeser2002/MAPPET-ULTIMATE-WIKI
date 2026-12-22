# IScriptEvent.httpPost

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void httpPost(String url, String body, String contentType, ScriptObjectMirror callback)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bir `https://` adresine gövdeli POST isteği atar. Kurallar `httpGet` ile aynıdır.

- `body`: gönderilecek metin
- `contentType`: örneğin `"application/json"`
- `callback`: `function (response, c)`

## Örnek

```javascript
function main(c)
{
    var veri = JSON.stringify({ oyuncu: String(c.getSubject().getName()) });

    c.httpPost("https://api.example.com/olay", veri, "application/json", function (cevap, c)
    {
        print("Durum kodu: " + cevap.getStatus());
    });
}
```

Ayrıca bak: [Yeni sürüm: HTTP istekleri](../../yenilikler/script/http-2.md)
