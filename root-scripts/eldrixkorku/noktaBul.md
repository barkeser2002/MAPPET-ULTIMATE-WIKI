# eldrixkorku.js — noktaBul() (satır 697)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedefe göre bir nokta bulur. yer=true ise zemine oturtmak mantıklıdır.
function noktaBul(h, yon, mesafe, yuk, i, adet)
{
    var p = h.getPosition();
    var yaw = Number(h.getYaw());
    var px = Number(p.x), py = Number(p.y), pz = Number(p.z);
    var ileri = 0, sag = 0, dy = 0;

    if (yon === Y_ON) ileri = mesafe;
    else if (yon === Y_ARKA) ileri = -mesafe;
    else if (yon === Y_SOL) sag = -mesafe;
    else if (yon === Y_SAG) sag = mesafe;
    else if (yon === Y_UST) dy = mesafe;
    else if (yon === Y_ALT) dy = -mesafe;
    else if (yon === Y_RAST)
    {
        var a = Math.random() * Math.PI * 2;

        ileri = Math.cos(a) * mesafe;
        sag = Math.sin(a) * mesafe;
    }
    else if (yon === Y_BAKIS)
    {
        var look = h.getLook();

        return {
            x: px + Number(look.x) * mesafe,
            y: py + Number(h.getEyeHeight()) + Number(look.y) * mesafe + yuk,
            z: pz + Number(look.z) * mesafe,
            yer: false
        };
    }
    else
    {
        var n = Math.max(1, adet);
        var a2 = (Math.PI * 2 / n) * i;

        ileri = Math.cos(a2) * mesafe;
        sag = Math.sin(a2) * mesafe;
    }

    var v = yonVektoru(yaw, ileri, sag);

    return { x: px + v.x, y: py + dy + yuk, z: pz + v.z, yer: (yon !== Y_UST && yon !== Y_ALT) };
}
```
