# IScriptItemStack.serialize

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound serialize()
```

Yığının tamamını (kimlik, adet, meta, NBT) tek bileşik olarak döndürür. `mappet.createItem(bilesik)` ile geri yüklenir.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();

    s.getStates().setString("yedek_esya", s.getMainItem().serialize().stringify());

    var geri = mappet.createItem(mappet.createCompound(s.getStates().getString("yedek_esya")));

    s.giveItem(geri);
}
```

Ayrıca bak: [Eşya kaydetme](../../rehberler/envanter/esya-kaydetme.md) · [INBTCompound](../INBTCompound/index.md)
