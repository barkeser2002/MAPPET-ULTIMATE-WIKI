# IScriptItemStack.isEmpty

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isEmpty()
```

Yığın boş mu, söyler. Eşyayla iş yapmadan önce ilk denetim budur.

Boş yığın bütün yuvalarda ortak tek nesnedir; ona `setData`, `setDisplayName` ya da `setRepairCost` ile yazma.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getMainItem().isEmpty()) c.getSubject().send("Elin boş.");
}
```
