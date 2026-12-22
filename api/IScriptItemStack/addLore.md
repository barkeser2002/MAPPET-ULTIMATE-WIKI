# IScriptItemStack.addLore

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addLore(String lore)
```

Eşya açıklamasının sonuna satır ekler. Eşyada hiç NBT yoksa **etkisizdir**; önce ad ver ya da boş veri koy.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (esya.isEmpty()) return;
    if (!esya.hasData()) esya.setData(mappet.createCompound()); // NBT yoksa satır eklenmez

    esya.addLore("§8Efsanevi eşya");
}
```
