# skull.js — step() (satır 415)

[← skull.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](step-2.md)

```javascript
function step(c, p, L)
{
    var world = p.getWorld();
    var q = Math.max(1, Math.min(3, Math.round(cfg(p, "quality"))));
    var size = Math.max(0.6, Math.min(1.6, cfg(p, "size")));
    var range = Math.max(8, Math.min(45, cfg(p, "range")));
    var glow = cfg(p, "glow") > 0, fxOn = cfg(p, "fx") > 0, assist = cfg(p, "assist") > 0;
    var T = { dust: ptype("reddust"), flame: ptype("flame"), smoke: ptype("largesmoke"), expl: ptype("explode") };
    var F = frame(p);

    L.age = (L.age || 0) + 2;

    var rise = Math.min(1, L.age / 26), e = 1 - Math.pow(1 - rise, 3);
    var bob = Math.sin(L.age * 0.12);
    var ctrs = [], mouths = [], i;

    for (i = 0; i < FORM.length; i++)
    {
        ctrs.push(skullCenter(F, i, size, e, bob));
        mouths.push(mouthOf(F, ctrs[i], size, e));
    }

    // dogus efekti
    if (L.age === 2 && fxOn)
    {
        for (i = 0; i < FORM.length; i++) world.spawnParticles(T.smoke, true, ctrs[i].x, ctrs[i].y - 1, ctrs[i].z, 5, 0.4, 0.2, 0.4, 0.01);
    }

    // kafatasi cizimi
    if (L.age % SK_EVERY[q] === 0 || L.age === 2)
    {
        for (i = 0; i < FORM.length; i++) drawSkull(world, T, F, ctrs[i], size, e, q, glow, fxOn);
    }

    var eyeY = F.py + p.getEyeHeight();
    var canFire = rise >= 1 && (cfg(p, "crouch") === 0 || p.isSneaking());
    var isSalvo = !!(L.until && L.age <= L.until);

    if (!canFire) { L.has = false; return; }

    // --- nisan noktasi
    var look = p.getLook();
    var ax, ay, az, hitEnt = null;
    var rt = p.rayTrace(range);

    if (rt && !rt.isMissed())
    {
        var hp = rt.getHitPosition();

        ax = hp.x; ay = hp.y; az = hp.z;
```
