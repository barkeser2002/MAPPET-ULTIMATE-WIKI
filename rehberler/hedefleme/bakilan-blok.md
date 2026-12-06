# Rehber: Bakılan bloğu ve boş noktayı bulma

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](bakilan-blok-2.md)

Blok hedefleyen güçlerde iki bilgi gerekir: bakılan blok ve onun hemen önündeki boş hücre (yeni blok oraya konur).

Hazır yöntemle:

```javascript
function hedefNokta(p, mesafe)
{
    var ray = p.rayTraceBlock(mesafe);

    if (ray && ray.isBlock())
    {
        var b = ray.getBlock();

        return { x: b.x + 0.5, y: b.y + 1, z: b.z + 0.5 };   // bloğun üst ortası
    }

    var look = p.getLook();
    var pos = p.getPosition();

    return { x: pos.x + look.x * 6, y: pos.y, z: pos.z + look.z * 6 };  // 6 blok ileri
}
```

`sandikbypolat.js` gökten düşen sandığın iniş noktasını böyle seçer.

Adım adım ışınla (`sentry_madde.js`): ışın boyunca çeyrek blokluk adımlarla ilerlenir, ilk dolu blokta durulur ve bir önceki boş hücre de saklanır.

```javascript
function isinTara(p, w)
{
    var pos = p.getPosition();
    var ex = pos.x, ey = pos.y + 1.62, ez = pos.z;
    var yaw = p.getYaw() * Math.PI / 180;
    var pitch = p.getPitch() * Math.PI / 180;
    var dx = -Math.sin(yaw) * Math.cos(pitch);
    var dy = -Math.sin(pitch);
    var dz = Math.cos(yaw) * Math.cos(pitch);
    var onceki = null;

    for (var i = 1; i <= 120; i++)          // 120 x 0.25 = 30 blok
    {
        var d = i * 0.25;
        var x = Math.floor(ex + dx * d);
        var y = Math.floor(ey + dy * d);
        var z = Math.floor(ez + dz * d);
        var b = w.getBlock(x, y, z);

        if (!b.isAir()) return { vurulan: { x: x, y: y, z: z, b: b }, onceki: onceki };

        onceki = { x: x, y: y, z: z };
    }

    return { vurulan: null, onceki: onceki };
}
```

- `vurulan`: alınacak ya da kırılacak blok.
