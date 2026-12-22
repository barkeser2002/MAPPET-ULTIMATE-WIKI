# IScriptHttpResponse.isOk

[← IScriptHttpResponse](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isOk()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Sunucu 2xx koduyla cevap verdi mi, söyler. Gövdeyi okumadan önce denetle.

## Örnek

```javascript
function main(c)
{
    c.httpGet("https://api.example.com/durum", function (response, c)
    {
        if (response.isOk()) c.getSubject().send(response.getBody());
        else c.getSubject().send("Cevap alınamadı.");
    });
}
```
