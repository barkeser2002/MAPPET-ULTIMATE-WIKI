# zihingucu.js — analyze() (satır 684)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// Z: oturum (son konum / hiz)  -> { id, text, short, conf, danger }
function analyze(p, t, Z)
{
    var tp = t.getPosition(), pp = p.getPosition();
    var dx = pp.x - tp.x, dy = (pp.y + 1.0) - (tp.y + 1.0), dz = pp.z - tp.z;
    var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    var look = t.getLook();
    var facing = dist > 0.05 ? (look.x * dx + look.y * dy + look.z * dz) / dist : 1;
    var hd = Math.sqrt(dx * dx + dz * dz);
    var sp = Math.sqrt(Z.vx * Z.vx + Z.vz * Z.vz) * 20;           // blok/sn
    var approach = (sp > 0.2 && hd > 0.05) ? (Z.vx * 20 * dx + Z.vz * 20 * dz) / (sp * hd) : 0;
    var it = itemKind(t);
    var sneak = false, air = false;

    try { sneak = t.isSneaking(); air = !t.isOnGround(); } catch (e) {}

    Z.dist = dist;
    Z.item = it;
    Z.facing = facing;
    Z.sp = sp;

    if (dist <= 3.4 && facing > 0.8 && (it.kind === "yakin" || it.kind === "bos" || it.kind === "diger")) return mkIntent("vurmak");
    if (it.kind === "menzilli" && facing > 0.93 && dist > 3.5) return mkIntent("nisan");
    if (it.kind === "buyu" && facing > 0.9) return mkIntent("buyu");
    if (approach > 0.6 && sp > 3.5 && facing > 0.55 && dist < 14) return mkIntent("atilis", dist < 8);
    if (approach < -0.5 && sp > 3) return mkIntent("kacis");
    if (air && Z.vy > 0.08) return mkIntent("zipla");
    if (sp > 3 && Math.abs(approach) < 0.35) return mkIntent("yan", dist < 8);
    if (sneak && sp < 1) return mkIntent("pusu", dist < 7);
    if (sp < 0.4 && facing < 0.3) return mkIntent("bekle");
    if (sp < 0.4) return mkIntent("izle");

    return mkIntent("dusun");
}
```
