# eldrixkorku.js — yap_golge() (satır 1022)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](yap_golge.md) · [sonraki](yap_golge-3.md)

```javascript
        aktorler.push({
            aci: Math.atan2(dz, dx),
            mes: mes,
            mes0: Math.max(2, mes),
            dy: n0.y - Number(pos.y),
            yer: n0.yer,
            rast: Math.random() * 360,
            olu: false,
            bt: 0
        });
    }

    // Tek adım: tüm aktörleri günceller, kaç tanesinin hâlâ görünür olduğunu döndürür
    var goster = function (hh, tick, t, sn, no)
    {
        var dunya = hh.getWorld();
        var tp = hh.getPosition();
        var tx = Number(tp.x), ty = Number(tp.y), tz = Number(tp.z);
        var look = hh.getLook();
        var lx = Number(look.x), ly = Number(look.y), lz = Number(look.z);
        var ln = Math.sqrt(lx * lx + lz * lz);
        var canli = 0;
        var ilk = true;

        for (var k = 0; k < aktorler.length; k++)
        {
            var a = aktorler[k];

            if (a.olu) continue;

            var q;

            if (hareket === HR_KOVALAYAN)
            {
                if (a.ax === undefined)
                {
                    a.ax = tx + Math.cos(a.aci) * a.mes;
                    a.az = tz + Math.sin(a.aci) * a.mes;
                }

                var ddx = tx - a.ax, ddz = tz - a.az;
                var dd = Math.sqrt(ddx * ddx + ddz * ddz);

                if (dd > 1.4)
                {
                    var m = Math.min(hiz * 0.15, dd - 1.4);

                    a.ax += ddx / dd * m;
                    a.az += ddz / dd * m;
                }
```
