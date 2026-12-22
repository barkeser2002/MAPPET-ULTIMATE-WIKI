# IScriptEntity.removePotion

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean removePotion(Potion potion)
```

Tek bir iksir etkisini kaldırır. Etki vardıysa `true` döner.

## Örnek

```javascript
function main(c)
{
    c.getSubject().removePotion(mappet.getPotion("poison"));
}
```
