# BasEgdir.js — cevir() (satır 159)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function cevir(p, e, yaw, pitch)
{
    var uid = null;

    try
    {
        uid = e.getUniqueId();
    }
    catch (e1)
    {
        uid = null;
    }

    if (uid)
    {
        komut(p, "execute " + uid + " ~ ~ ~ tp @s ~ ~ ~ " + sayi(yaw) + " " + sayi(pitch));

        if (DONDUR === 1)
        {
            komut(p, "effect " + uid + " minecraft:slowness 2 6 true");
        }

        return;
    }

    try
    {
        e.setRotations(pitch, yaw, yaw);
    }
    catch (e2)
    {
        hata(p, "Bas cevrilemedi: " + e2);
    }
}
```
