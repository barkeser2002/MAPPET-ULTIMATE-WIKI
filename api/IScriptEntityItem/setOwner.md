# IScriptEntityItem.setOwner

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setOwner(String owner)
```

Eşyayı yalnızca verilen addaki oyuncu alabilsin diye işaretler; ömrünün son 10 saniyesinde herkes alabilir. Herkese açmak için `null` ver. Boş metin verme: o zaman kimse alamaz.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();
    var ganimet = c.getWorld().dropItemStack(mappet.createItem("minecraft:emerald", 3), pos.x, pos.y, pos.z);

    if (ganimet) ganimet.setOwner(p.getName());
}
```
