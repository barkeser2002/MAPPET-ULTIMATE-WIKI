# IScriptEntityItem.setNoDespawn

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setNoDespawn()
```

Eşyanın yaşını -6000 yapar: olağan ömürle yaklaşık 10 dakika durur, sonra yine kaybolur. Hiç kaybolmaması için `setAge(-32768)` kullan.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);

    entityItem.setNoDespawn();
    entityItem.setInfinitePickupDelay();
}
```
