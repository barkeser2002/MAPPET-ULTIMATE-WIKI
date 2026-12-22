# IScriptItem.isSame

[← IScriptItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isSame(IScriptItem item)
```

İki eşya türü aynı mı, söyler. Meta ve NBT karşılaştırılmaz.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s.getMainItem().getItem().isSame(s.getOffItem().getItem())) s.send("İki elinde de aynı eşya var.");
}
```
