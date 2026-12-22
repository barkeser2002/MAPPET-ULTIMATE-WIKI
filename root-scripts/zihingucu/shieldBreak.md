# zihingucu.js — shieldBreak() (satır 310)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- kalkan
function shieldBreak(p)
{
    var st = p.getStates(), pos = p.getPosition(), w = p.getWorld();

    st.setNumber("mz.shield", 0);
    st.setNumber("mz.lock", worldTime(p) + SHIELD_LOCK);

    var T = { dust: ptype("reddust"), cloud: ptype("cloud") };

    for (var i = 0; i < 16; i++)
    {
        var a = i * Math.PI / 8;

        part(w, T.dust, pos.x + Math.cos(a) * 0.7, pos.y + 1.7, pos.z + Math.sin(a) * 0.7, 0.9, 0.2, 0.6);
    }

    w.spawnParticles(T.cloud, true, pos.x, pos.y + 1.7, pos.z, 8, 0.4, 0.3, 0.4, 0.05);
    snd(w, "minecraft:block.glass.break", pos.x, pos.y, pos.z, 0.9, 0.6);

    p.sendTitle("\u00a7cKALKAN KIRILDI");
    p.sendSubtitle("\u00a77Zihnin a\u00e7\u0131kta! (" + Math.round(SHIELD_LOCK / 20) + " sn toparlan\u0131yor)");
    p.send(CHAT + "\u00a7cZihinsel kalkan\u0131n k\u0131r\u0131ld\u0131! Odak t\u00fckendi.");
}
```
