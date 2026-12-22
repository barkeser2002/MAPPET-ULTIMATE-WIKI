# IScriptEntity.getModifier

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
double getModifier(String modifierName)
```

`setModifier` ile konan değeri döndürür; yoksa 0. Özelliğin toplam değeri değildir.

## Örnek

```javascript
function main(c)
{
    print(c.getSubject().getModifier("generic.movementSpeed"));
}
```
