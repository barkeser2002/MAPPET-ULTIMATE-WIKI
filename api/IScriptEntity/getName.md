# IScriptEntity.getName

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getName()
```

Varlığın adını döndürür; oyuncuda kullanıcı adıdır.

Java metni döner. `===` ile karşılaştırmadan önce `String(...)` ile sar.

## Örnek

```javascript
function main(c)
{
    var ad = String(c.getSubject().getName());

    c.send(ad + " geldi!");
}
```
