# HologramByPolat.js — hologramOlustur() (satır 117)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  HOLOGRAM (tek displayMorph çağrısı)
// ---------------------------------------------------
function hologramOlustur(c, oyuncu, a)
{
    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations(); // {x: pitch, y: gövde yaw, z: gerçek kafa yaw'ı}

    var yaw = a.kafa ? rot.z : rot.y;
    var rad = yaw * Math.PI / 180;

    // Baktığın yöne doğru "ileri" kadar kaydır (Minecraft: yön = (-sin, cos))
    var hx = pos.x - Math.sin(rad) * a.ileri;
    var hy = pos.y + a.y;
    var hz = pos.z + Math.cos(rad) * a.ileri;

    var morph = hazirlaMorph(oyuncu, a.kendiSkin);

    world.displayMorph(morph, Math.round(a.sure * 20), hx, hy, hz, yaw, rot.x, Math.round(a.menzil), a.sadeceBen ? oyuncu : null);

    // Hologram oluştu: GM3 ol, hologram süresi bitince eski moda dön
    if (a.gm3)
    {
        gm3Baslat(c, oyuncu, a.sure);
    }
}
```
