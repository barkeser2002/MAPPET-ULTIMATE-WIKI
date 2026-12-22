# hologram2.js — hologramDongusu() (satır 125)

[← hologram2.js](index.md) · [← Master](../../wiki.md)

```javascript
function hologramDongusu(c, oyuncu, morph)
{
    var durumlar = oyuncu.getStates();

    if (durumlar.getNumber("hologram_gm3_acik") !== 1)
    {
        // Script tekrar calistirilip kapatildiysa dongu burada kendini durdurur.
        return;
    }

    var world = c.getWorld();
    var pos = oyuncu.getPosition();
    var rot = oyuncu.getRotations(); // {x: pitch, y: govde yaw, z: gercek kafa yaw'i}

    // Gercek konumunda, govde yonunde ve kafa aciyla yeniden cizilir.
    world.displayMorph(morph, FRAME_TICKS + 2, pos.x, pos.y, pos.z, rot.z, rot.x, RANGE, null);

    c.scheduleScript(FRAME_TICKS, function (ctx)
    {
        hologramDongusu(ctx, oyuncu, morph);
    });
}
```
