# IScriptWorld.setRaining

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setRaining(boolean raining)
```

Yağmuru başlatır ya da durdurur.

Nether, End gibi diğer boyutların dünyasında etkisizdir; `c.getServer().getWorld(0)` üzerinden çağır.

## Örnek

```javascript
function main(c)
{
    var w = c.getWorld();

    w.setRaining(!w.isRaining());
}
```
