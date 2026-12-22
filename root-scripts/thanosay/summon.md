# thanosay.js — summon() (satır 413)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function summon(c, pl)
{
    var st = S(c);
    var cf = cfgGet(st);
    var uid = String(pl.getUniqueId());

    if (!isAuth(cf, String(pl.getName()))) return res(false, "Bu g\u00fcce eri\u015fimin yok. (Ad\u0131n: " + pl.getName() + ")");
    if (moonGet(uid)) return res(false, "Zaten bir ay\u0131n var.");

    var left = cdLeft(uid);

    if (left > 0) return res(false, "G\u00fc\u00e7 dinleniyor: " + left + " sn.");

    var H = holdPoint(pl, cf);
    var d = dirOf(pl);
    var M = {
        uid: uid, n: String(pl.getName()), ph: "pull", t: 0, bt: 0,
        x: H.x + d.x * 35, y: H.y + 95, z: H.z + d.z * 35, r: cf.boyut * 0.3,
        sx: H.x + d.x * 35, sy: H.y + 95, sz: H.z + d.z * 35,
        dx: 0, dy: -1, dz: 0, tx: 0, ty: 0, tz: 0, tu: "", px: 0, py: 0, pz: 0
    };
    var a = actGet();

    a.push(uid);
    actSet(a);
    moonSet(M);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.lightning.thunder", p.x, p.y, p.z, 3.0, 0.5);
    snd(w, "minecraft:entity.wither.spawn", p.x, p.y, p.z, 0.8, 0.5);
    abar(pl, mappet.style("light_purple", "bold") + "AY \u00c7A\u011eRILIYOR...");
    ensureTick(c);

    return res(true, "Ay g\u00f6kten iniyor...");
}
```
