# IScriptItemStack.getData

[← IScriptItemStack](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getData()
```

Eşyanın NBT bileşiğini döndürür. Eşyada hiç NBT yoksa boş bir bileşik gelir ve ona yazılanlar eşyaya **işlemez**; değişiklikten sonra `setData` çağır.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (esya.isEmpty()) return;

    var veri = esya.getData();

    veri.setInt("kullanim", veri.getInt("kullanim") + 1);
    esya.setData(veri);
    c.getSubject().send("Kullanım: " + veri.getInt("kullanim"));
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
