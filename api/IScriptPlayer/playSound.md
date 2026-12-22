# IScriptPlayer.playSound

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void playSound(String event, double x, double y, double z)
void playSound(String event, String soundCategory, double x, double y, double z)
void playSound(String event, String soundCategory, double x, double y, double z, float volume, float pitch)
void playSound(String event, double x, double y, double z, float volume, float pitch)
```

Oyun sesini yalnızca bu oyuncuya, verilen noktadan çalar. Uzaktaki noktadan gelen ses kısılır.

- `event`: `"minecraft:block.note.pling"` gibi ses kimliği
- `soundCategory`: hangi ses ayarına bağlı (`master`, `music`, `player`...)
- `volume`, `pitch`: ses düzeyi ve perde (1 olağan)

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();
    var pos = p.getPosition();

    p.playSound("minecraft:block.note.pling", pos.x, pos.y, pos.z, 1, 1.5);
}
```

Ayrıca bak: [Ses çalma](../../rehberler/efektler/ses-calma.md)
