# INBTCompound.getList

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTList getList(String key)
```

Anahtardaki listeyi ([INBTList](../INBTList/index.md)) döndürür; yoksa boş liste gelir.

## Örnek

```javascript
function main(c)
{
    var buyuler = c.getSubject().getMainItem().getData().getList("ench");

    for (var i = 0; i < buyuler.size(); i++)
    {
        var b = buyuler.getCompound(i);
        c.getSubject().send("Büyü " + b.getShort("id") + ", seviye " + b.getShort("lvl"));
    }
}
```
