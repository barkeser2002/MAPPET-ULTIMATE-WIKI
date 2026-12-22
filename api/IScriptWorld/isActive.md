# IScriptWorld.isActive

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isActive(int x, int y, int z)
```

Noktadaki düğme, kol ya da basınç plakası etkin mi, söyler.

## Örnek

```javascript
function main(c)
{
    if (c.getWorld().isActive(100, 64, 200)) c.getSubject().send("Kol çekili.");
}
```
