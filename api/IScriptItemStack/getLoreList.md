# IScriptItemStack.getLoreList

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
List<String> getLoreList()
```

Bütün açıklama satırlarını liste olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var satirlar = c.getSubject().getMainItem().getLoreList();

    for (var i = 0; i < satirlar.size(); i++) c.getSubject().send(satirlar.get(i));
}
```
