# IScriptHttpResponse.getHeader

[← IScriptHttpResponse](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getHeader(String name)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Cevap başlığını döndürür; ad büyük küçük harfe duyarsızdır. Başlık yoksa boş metin gelir.

## Örnek

```javascript
function main(c)
{
    c.httpGet("https://api.example.com/durum", function (response, c)
    {
        print(response.getHeader("Content-Type"));
    });
}
```
