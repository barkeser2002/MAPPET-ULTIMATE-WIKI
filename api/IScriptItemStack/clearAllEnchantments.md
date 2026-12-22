# IScriptItemStack.clearAllEnchantments

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clearAllEnchantments()
```

Eşyanın bütün büyülerini siler. Büyülü kitaptaki büyüleri silmez.

## Örnek

```javascript
function main(c)
{
    c.getSubject().getMainItem().clearAllEnchantments();
}
```
