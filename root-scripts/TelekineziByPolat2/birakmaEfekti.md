# TelekineziByPolat2.js — birakmaEfekti() (satır 170)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Birakma ani: iki renkli parilti
function birakmaEfekti(hedef, renkler)
{
    if (!PARTIKUL) return;

    if (!renkler) renkler = varsayilanRenkler();

    try
    {
        var world = hedef.getWorld();
        var pos = hedef.getPosition();

        for (var i = 0; i < 14; i++)
        {
            toz(world, renkler[i % 2], pos.x + (Math.random() * 2 - 1) * 0.5, pos.y + 1.0 + (Math.random() * 2 - 1) * 0.7, pos.z + (Math.random() * 2 - 1) * 0.5);
        }

        sesCal(world, "entity.firework.twinkle", pos.x, pos.y, pos.z, 0.8, 1.2);
    }
    catch (err) {}
}
```
