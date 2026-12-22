# IScriptItemStack.setLore

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setLore(int index, String lore)
```

Var olan açıklama satırını değiştirir. Satır yoksa hata oluşur; yeni satır için `addLore` kullan.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (esya.isEmpty()) return;
    if (!esya.hasData()) esya.setData(mappet.createCompound());

    if (esya.getLoreList().size() > 0) esya.setLore(0, "§7Kalan kullanım: 3");
    else esya.addLore("§7Kalan kullanım: 3");
}
```
