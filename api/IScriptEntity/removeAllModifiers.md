# IScriptEntity.removeAllModifiers

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void removeAllModifiers()
```

`setModifier` ile konan bütün özellik eklerini kaldırır. Zırh, eşya ve iksirden gelen ekler kalır.

## Örnek

```javascript
function main(c)
{
    c.getSubject().removeAllModifiers();
}
```
