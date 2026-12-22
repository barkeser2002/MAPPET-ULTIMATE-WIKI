# IScriptEntity.hasPotion

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasPotion(Potion potion)
```

Varlıkta bu iksir etkisi var mı, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().hasPotion(mappet.getPotion("invisibility"))) c.getSubject().send("Görünmezsin.");
}
```
