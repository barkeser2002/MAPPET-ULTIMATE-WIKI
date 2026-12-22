# IScriptEntityItem.setAge

[← IScriptEntityItem](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setAge(int age)
```

Eşyanın yaşını ayarlar. 0 vermek kaybolma süresini baştan başlatır.

## Örnek (özgün Javadoc)

```javascript
function main(c)
{
    var item = mappet.createItem("minecraft:diamond_hoe");
    var pos = c.getSubject().getPosition();

    var entityItem = c.getWorld().dropItemStack(item, pos.x, pos.y + 3, pos.z);
    entityItem.setAge(5000);
    c.getSubject().send("Item's age: " + entityItem.getAge());
}
```
