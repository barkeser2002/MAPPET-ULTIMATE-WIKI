# IScriptWorld.playSound

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void playSound(String event, double x, double y, double z)
void playSound(String event, double x, double y, double z, float volume, float pitch)
```

Oyun sesini verilen noktadan bütün oyunculara çalar; uzaktakiler kısık duyar ya da duymaz. `volume` 1'in üstünde duyulma mesafesini artırır, `pitch` 0.5-2 arası perdedir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    c.getWorld().playSound("minecraft:entity.lightning.thunder", pos.x, pos.y, pos.z, 2, 0.8);
}
```

Ayrıca bak: [Ses çalma](../../rehberler/efektler/ses-calma.md)
