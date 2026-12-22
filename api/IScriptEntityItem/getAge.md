# IScriptEntityItem.getAge

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getAge()
```

Eşyanın yaşını tick olarak döndürür. Yaş, ömre ulaşınca eşya kaybolur.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    c.getSubject().send("Item's age: " + entityItem.getAge());
}
```
