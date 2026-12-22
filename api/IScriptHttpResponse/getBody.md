# IScriptHttpResponse.getBody

[← IScriptHttpResponse](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getBody()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Cevabın gövdesini UTF-8 metin olarak döndürür; yoksa boş metin. JSON cevabı `JSON.parse` ile çözülür.

## Örnek

```javascript
function main(c)
{
    c.httpGet("https://api.example.com/durum.json", function (response, c)
    {
        if (!response.isOk()) return;

        var veri = JSON.parse(String(response.getBody()));

        c.getSubject().send("Çevrimiçi: " + veri.online);
    });
}
```
