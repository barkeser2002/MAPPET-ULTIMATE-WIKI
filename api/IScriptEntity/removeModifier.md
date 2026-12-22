# IScriptEntity.removeModifier

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void removeModifier(String modifierName)
```

`setModifier` ile konan tek bir eki kaldırır.

## Örnek

```javascript
function main(c)
{
    c.getSubject().removeModifier("generic.movementSpeed");
}
```
