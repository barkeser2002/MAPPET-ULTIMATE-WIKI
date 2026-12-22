# simbiyort.js — drive() (satır 684)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KONTROL MODU: simbiyot spectator'da uçar, konak onu takip eder
// ---------------------------------------------------------------------
function drive(sym, host, n)
{
    var sp = sym.getPosition();
    var hp = host.getPosition();
    var dx = sp.x - hp.x;
    var dy = sp.y - hp.y;
    var dz = sp.z - hp.z;
    var d = Math.sqrt(dx * dx + dz * dz);

    // tasma
    if (d > LEASH || Math.abs(dy) > LEASH)
    {
        sym.setPosition(hp.x, hp.y + 1.5, hp.z);
        return;
    }

    // bakış yönü simbiyotun
    var r = sym.getRotations();
    host.lockRotation(r.y, r.x, r.z);

    // bağ ipi
    if (n % 2 === 0)
    {
        for (var f = 0.15; f < 1.0; f += 0.17)
        {
            cfx(host, dx * f, dy * f + 1.0 + Math.sin(n * 0.3 + f * 6) * 0.15, dz * f, C_HOT);
        }
    }

    if (d > 0.6)
    {
        var stp = Math.min(d - 0.4, 0.28);
        var nx = hp.x + dx / d * stp;
        var nz = hp.z + dz / d * stp;
        var w = host.getWorld();
        var y = hp.y;

        if (!free(w, nx, y, nz))
        {
            if (dy > 0.5 && free(w, nx, y + 1, nz)) y += 1;   // basamak çık
            else return;                                       // duvar
        }

        host.setPosition(nx, y, nz);
    }
}
```
