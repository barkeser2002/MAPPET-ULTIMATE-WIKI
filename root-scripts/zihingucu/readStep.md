# zihingucu.js — readStep() (satır 810)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](readStep-2.md)

```javascript
function readStep(c, p, L)
{
    var Z = L.read, server = c.getServer();

    if (!server.entityExists(Z.uuid)) { endRead(p, L, "hedef kayboldu"); return false; }

    var t = server.getEntity(Z.uuid);

    if (!t || t.getHp() <= 0) { endRead(p, L, "hedef \u00f6ld\u00fc"); return false; }
    if (t.getDimension() !== p.getDimension()) { endRead(p, L, "farkl\u0131 boyut"); return false; }
    if (L.age >= Z.until) { endRead(p, L, "s\u00fcre doldu"); return false; }

    if (focusAdd(p, -READ_DRAIN * 0.1) <= 0) { endRead(p, L, "odak t\u00fckendi"); return false; }

    var tp = t.getPosition(), pp = p.getPosition();
    var dist = dist3(tp, pp);

    if (dist > READ_RANGE + 10) { endRead(p, L, "menzil d\u0131\u015f\u0131"); return false; }

    // hiz (blok/tick, 2 tick'te bir ornek) ve yaklasma hizi
    var nvx = (tp.x - Z.lx) / 2, nvy = (tp.y - Z.ly) / 2, nvz = (tp.z - Z.lz) / 2;

    Z.vx = Z.vx * 0.5 + nvx * 0.5;
    Z.vy = Z.vy * 0.5 + nvy * 0.5;
    Z.vz = Z.vz * 0.5 + nvz * 0.5;
    Z.lx = tp.x; Z.ly = tp.y; Z.lz = tp.z;

    var closing = Z.pd !== undefined ? (Z.pd - dist) / 2 * 20 : 0;     // blok/sn (+ = yaklasiyor)

    Z.cl = (Z.cl || 0) * 0.6 + closing * 0.4;
    Z.pd = dist;

    var a = analyze(p, t, Z);

    if (Z.decoy) a = fakeIntent(Z, a, L.age);

    var hpFrac = t.getMaxHp() > 0 ? t.getHp() / t.getMaxHp() : 1;
    var world = p.getWorld(), T = { dust: ptype("reddust") };
    var el = L.age - Z.start, sc = 1.4 - 0.1 * powerOf(p);
    var depth = Z.partial ? 1 : (el >= STAGE3 * sc ? 3 : (el >= STAGE2 * sc ? 2 : 1));
```
