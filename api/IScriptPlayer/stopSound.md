# IScriptPlayer.stopSound

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void stopSound(String event)
void stopSound(String event, String category)
```

Bu oyuncuda çalan belirli bir oyun sesini keser. İstenirse yalnızca bir ses kategorisinde aranır.

## Örnek

```javascript
function main(c)
{
    c.getSubject().stopSound("minecraft:music.game");
}
```
