# IScriptWorld.displayMorph

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, int range)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch, int range)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch, int range, IScriptPlayer player)
```

Dünyada sabit bir noktada geçici morph gösterir. Varlığa bağlı olmasını istersen `varlik.displayMorph` kullan.

- `expiration`: ekranda kalma süresi (tick)
- `yaw`, `pitch`: dönüş
- `range`: kaç blok içindeki oyunculara gönderilsin (yoksa 64, en çok 256)
- `player`: yalnızca bu oyuncu görsün; `null` ise herkes

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var morph = mappet.createMorph('{Name:"block",Block:"minecraft:beacon"}');

    c.getWorld().displayMorph(morph, 100, pos.x, pos.y + 3, pos.z);
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md) · [IScriptPlayer](../IScriptPlayer/index.md)
