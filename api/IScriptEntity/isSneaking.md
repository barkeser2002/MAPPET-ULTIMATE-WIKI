# IScriptEntity.isSneaking

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSneaking()
```

Eğiliyor mu (Shift), söyler. Aynı eşyaya ikinci işlev bağlamak için sık kullanılır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.send(s.isSneaking() ? "İkinci yetenek" : "Birinci yetenek");
}
```
