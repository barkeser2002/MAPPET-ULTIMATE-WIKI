# IScriptItemStack.getMeta

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getMeta()
```

Meta değerini döndürür: alt tür (yün rengi) ya da aletlerde alınan hasar.

## Örnek

```javascript
function main(c)
{
    print(c.getSubject().getMainItem().getMeta());
}
```
