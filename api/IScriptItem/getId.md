# IScriptItem.getId

[← IScriptItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getId()
```

Eşya kimliğini döndürür: `minecraft:stick` gibi. Karşılaştırmadan önce `String(...)` ile sar.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (String(esya.getItem().getId()) === "minecraft:stick") c.getSubject().send("Elinde çubuk var.");
}
```
