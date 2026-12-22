# IScriptEntity.displayMorph

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, boolean rotate)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch, boolean rotate)
void displayMorph(AbstractMorph morph, int expiration, double x, double y, double z, float yaw, float pitch, boolean rotate, IScriptPlayer player)
```

Varlığa bağlı geçici bir morph gösterir; varlıkla birlikte hareket eder. Kanat, aura, hologram gibi efektler böyle yapılır.

- `expiration`: ekranda kalma süresi (tick)
- `x`, `y`, `z`: varlığa göre kayma; dünya eksenlerindedir, bakışla dönmez
- `rotate`: varlığın bakışını izlesin mi; `yaw`, `pitch`: ek dönüş, yalnızca `rotate` doğruyken işler
- `player`: yalnızca bu oyuncu görsün; `null` ise herkes

## Örnek

```javascript
function main(c)
{
    var kup = mappet.createMorph('{Name:"block",Block:"minecraft:diamond_block"}');

    // Başının üstünde 5 saniye
    c.getSubject().displayMorph(kup, 100, 0, 2.5, 0);
}
```

Ayrıca bak: [Morph ve görünüm](../../rehberler/morph/index.md) · [IScriptPlayer](../IScriptPlayer/index.md)
