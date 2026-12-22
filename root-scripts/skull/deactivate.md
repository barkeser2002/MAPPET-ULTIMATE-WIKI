# skull.js — deactivate() (satır 363)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function deactivate(c, p)
{
    if (!isOn(p)) return false;

    var F = frame(p), w = p.getWorld(), T = { smoke: ptype("largesmoke"), flame: ptype("flame") };
    var size = cfg(p, "size");

    for (var i = 0; i < FORM.length; i++)
    {
        var ctr = skullCenter(F, i, size, 1, 0);

        w.spawnParticles(T.smoke, true, ctr.x, ctr.y, ctr.z, 6, 0.5, 0.5, 0.5, 0.02);
        w.spawnParticles(T.flame, true, ctr.x, ctr.y, ctr.z, 8, 0.5, 0.5, 0.5, 0.03);
    }

    snd(w, "minecraft:entity.skeleton.death", F.px, F.py, F.pz, 0.9, 0.6);

    p.getStates().setNumber("sk.on", 0);
    stopLoop(p);
    p.send(CHAT + "Kafataslar\u0131 da\u011f\u0131ld\u0131.");

    return true;
}
```
