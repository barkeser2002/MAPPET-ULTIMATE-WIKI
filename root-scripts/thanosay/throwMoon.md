# thanosay.js — throwMoon() (satır 450)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function throwMoon(c, pl)
{
    var st = S(c);
    var cf = cfgGet(st);
    var uid = String(pl.getUniqueId());
    var M = moonGet(uid);

    if (!M) return res(false, "Elinde ay yok. \u00d6nce ay\u0131 \u00e7a\u011f\u0131r.");
    if (M.ph !== "hold") return res(false, M.ph === "pull" ? "Ay hen\u00fcz inmedi, bekle." : "Ay zaten f\u0131rlat\u0131ld\u0131.");

    var a = aimAt(pl, cf);
    var dx = a.x - M.x, dy = a.y - M.y, dz = a.z - M.z;
    var len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;

    M.ph = "fly";
    M.t = 0;
    M.dx = dx / len;
    M.dy = dy / len;
    M.dz = dz / len;
    M.tx = a.x;
    M.ty = a.y;
    M.tz = a.z;
    M.tu = a.e ? String(a.e.getUniqueId()) : "";
    M.kind = a.kind;
    moonSet(M);

    mappet.set(NS + "cd." + uid, nowMs() + cf.cd * 1000);

    var w = pl.getWorld(), p = pl.getPosition();

    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 1.5, 0.5);
    snd(w, "minecraft:entity.enderdragon.growl", p.x, p.y, p.z, 1.5, 0.6);

    try { pl.swingArm(); } catch (e) {}

    abar(pl, mappet.style("gold", "bold") + "AY FIRLATILDI!");
    ensureTick(c);

    return res(true, a.kind === "entity" ? "Ay hedefe kilitlendi ve f\u0131rlat\u0131ld\u0131!" : "Ay f\u0131rlat\u0131ld\u0131!");
}
```
