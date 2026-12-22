# spatial_interference.js — cikisEfekti() (satır 667)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function cikisEfekti(c, p, zid)
{
    try
    {
        p.sendActionBar(S + "a✔ SİNYAL YENİDEN BAĞLANDI");

        var pos = p.getPosition();

        p.playSound("minecraft:block.note.pling", Number(pos.x), Number(pos.y), Number(pos.z), 0.5, 1.6);
    }
    catch (err) {}

    logla(p.getName() + " çıktı: " + zid);
}
```
