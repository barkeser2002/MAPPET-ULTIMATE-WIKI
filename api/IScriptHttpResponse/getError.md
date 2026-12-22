# IScriptHttpResponse.getError

[← IScriptHttpResponse](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getError()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Cevap alınamadıysa nedenini döndürür: bağlanamadı, süre doldu, gövde çok büyük. Sunucu cevap verdiyse boş metindir.

## Örnek

```javascript
function main(c)
{
    c.httpGet("https://api.example.com/durum", function (response, c)
    {
        if (!response.isOk()) mappet.getLogger().warning("İstek: " + (response.getError() || response.getStatus()));
    });
}
```
