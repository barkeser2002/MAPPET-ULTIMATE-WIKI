# IScriptStorage.set

[← IScriptStorage](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void set(String key, Object value)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Değeri kaydeder: metin, sayı ya da `true`/`false`. `null` anahtarı siler; nesne ve dizi hata verir, önce `JSON.stringify` ile metne çevir.

Script başına sınır yaklaşık 1 MB'tır; aşılırsa hata verir ve değer yazılmaz.

## Örnek

```javascript
function main(c)
{
    var depo = c.getStorage();

    depo.set("ayar", JSON.stringify({ hiz: 2, renk: "mavi" }));
}
```
