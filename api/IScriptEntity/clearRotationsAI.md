# IScriptEntity.clearRotationsAI

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void clearRotationsAI()
```

`setRotationsAI` ile verilen bakışı kaldırır.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc) npc.clearRotationsAI();
}
```
