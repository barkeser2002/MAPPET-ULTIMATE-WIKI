# tepme.js — recoilAdimi() (satır 24)

[← tepme.js](index.md) · [← Master](../../wiki.md)

```javascript
function recoilAdimi(c, oyuncu, index)
{
    if (index >= RECOIL_ADIMLARI.length)
    {
        return;
    }

    var delta = RECOIL_ADIMLARI[index];
    var rot = oyuncu.getRotations(); // {x: pitch, y: govde yaw, z: kafa yaw}

    var yeniPitch = rot.x + delta;

    // Pitch -90 (yukari) ile 90 (asagi) arasinda sinirlandir
    if (yeniPitch < -90) yeniPitch = -90;
    if (yeniPitch > 90) yeniPitch = 90;

    try
    {
        oyuncu.setRotations(yeniPitch, rot.y, rot.z);
    }
    catch (e)
    {
        // setRotations yoksa sessizce vazgec, komut kullanmiyoruz
        return;
    }

    c.scheduleScript(1, function (ctx)
    {
        recoilAdimi(ctx, oyuncu, index + 1);
    });
}
```
