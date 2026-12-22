# IScriptWorld.stopSound

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void stopSound(String event)
void stopSound(String event, String category)
```

Belirli bir oyun sesini bütün oyuncularda keser. İstenirse yalnızca bir ses kategorisinde aranır.

## Örnek

```javascript
function main(c)
{
    c.getWorld().stopSound("minecraft:music.game", "music");
}
```
