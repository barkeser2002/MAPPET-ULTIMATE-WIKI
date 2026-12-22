# IScriptHttpResponse.getStatus

[← IScriptHttpResponse](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getStatus()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

HTTP durum kodunu döndürür (200, 404). Cevap hiç alınamadıysa 0. Yönlendirme izlenmez; 301 ve 302 olduğu gibi gelir.

## Örnek

```javascript
function main(c)
{
    c.httpGet("https://api.example.com/durum", function (response, c)
    {
        if (response.getStatus() === 404) c.getSubject().send("Sayfa yok.");
    });
}
```
