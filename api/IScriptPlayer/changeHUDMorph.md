# IScriptPlayer.changeHUDMorph

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void changeHUDMorph(String id, int index, AbstractMorph morph)
void changeHUDMorph(String id, int index, INBTCompound morph)  // yeni sürüm
```

Açık HUD sahnesindeki tek bir morph'u değiştirir; sahnenin tamamını yeniden göndermez.

- `index`: sahnedeki sıra (0 ilk)
- `morph`: morph nesnesi; yeni sürümde NBT bileşiği de olur

## Örnek

```javascript
function main(c)
{
    var yazi = mappet.createMorph('{Name:"label",Label:"Skor: 10"}');

    c.getSubject().changeHUDMorph("skor", 0, yazi);
}
```

Ayrıca bak: [Kalıcı HUD](../../rehberler/arayuz/hud.md) · [INBTCompound](../INBTCompound/index.md)
