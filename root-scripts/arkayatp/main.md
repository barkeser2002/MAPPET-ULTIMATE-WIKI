# arkayatp.js — main() (satır 34)

[← arkayatp.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var hedef = bakilanOyuncu(p);

    if (!hedef) return;

    try
    {
        // Hedefin baktigi yonun tersi: arkasi
        var yaw = Number(hedef.getRotations().y) * Math.PI / 180;
        var fx = -Math.sin(yaw);
        var fz = Math.cos(yaw);

        var hp = hedef.getPosition();

        var x = hp.x - fx * MESAFE;
        var y = hp.y + YUKSEKLIK_FARKI;
        var z = hp.z - fz * MESAFE;

        // Hedefe bakacak sekilde yon: Minecraft yaw = atan2(-dx, dz)
        var dx = hp.x - x;
        var dz = hp.z - z;
        var bakYaw = Math.atan2(-dx, dz) * 180 / Math.PI;

        p.setPosition(x, y, z);
        p.setRotations(0, bakYaw, bakYaw);
    }
    catch (err)
    {
        mappet.getLogger().error("arkana_isinlan hata: " + err);
    }
}
```
