# IScriptWorld.stopAllSounds

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void stopAllSounds()
```

Bütün oyun seslerini bütün oyuncularda keser. `playAudio` ile çalınanları kesmez.

## Örnek

```javascript
function main(c)
{
    c.getWorld().stopAllSounds();
}
```
