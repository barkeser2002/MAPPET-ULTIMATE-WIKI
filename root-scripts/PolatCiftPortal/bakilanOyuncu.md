# PolatCiftPortal.js — bakilanOyuncu() (satır 494)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function bakilanOyuncu(c, p)
{
    var ent = p.getMinecraftEntity();
    var goz = ent.func_174824_e(1.0);   // gözün konumu (Vec3d)
    var bak = ent.func_70040_Z();       // bakış yönü (Vec3d)

    var gx = goz.field_72450_a, gy = goz.field_72448_b, gz = goz.field_72449_c;
    var lx = bak.field_72450_a, ly = bak.field_72448_b, lz = bak.field_72449_c;

    var benAd = String(p.getName());
    var benBoyut = boyutNo(p);
    var liste = c.getServer().getAllPlayers();
    var enIyi = null;
    var enKucukAci = 999;

    for (var i = 0; i < liste.length; i++)
    {
        var o = liste[i];

        if (String(o.getName()) === benAd) continue;

        var ob = boyutNo(o);

        if (benBoyut !== null && ob !== null && benBoyut !== ob) continue;

        var pos = o.getPosition();
        var dx = pos.x - gx;
        var dy = (pos.y + 0.9) - gy;      // gövdenin ortası
        var dz = pos.z - gz;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (d < 0.5 || d > MENZIL) continue;

        var cos = (dx * lx + dy * ly + dz * lz) / d;
        var aci = Math.acos(Math.max(-1, Math.min(1, cos)));

        if (aci <= Math.atan(TOLERANS / d) + 0.02 && aci < enKucukAci)
        {
            enKucukAci = aci;
            enIyi = o;
        }
    }

    return enIyi;
}
```
