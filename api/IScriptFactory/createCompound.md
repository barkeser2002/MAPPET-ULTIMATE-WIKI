# IScriptFactory.createCompound

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound createCompound()
INBTCompound createCompound(String nbt)
```

Boş ya da verilen metinden bir NBT bileşiği oluşturur. Metin geçersizse hata vermez, **boş** bileşik döndürür; beklediğin anahtarı `has` ile denetle.

## Örnek

```javascript
function main(c)
{
    var nbt = mappet.createCompound('{Ad:"Kule",Kat:3}');

    if (nbt.has("Kat")) c.getSubject().send(nbt.getString("Ad") + ": " + nbt.getInt("Kat") + " kat");
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
