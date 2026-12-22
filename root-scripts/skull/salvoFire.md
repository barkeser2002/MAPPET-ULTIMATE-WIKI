# skull.js — salvoFire() (satır 387)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function salvoFire(c, p)
{
    if (!isOn(p)) { p.send(CHAT + "\u00d6nce g\u00fcc\u00fc aktif et."); return false; }

    var name = nm(p), L = jget("sk.loop." + name);

    if (!L) return false;

    var now = worldTime(p);

    if (now < (L.cd || 0))
    {
        p.send(CHAT + "Salvo haz\u0131r de\u011fil (" + Math.ceil(((L.cd || 0) - now) / 20) + " sn).");
        return false;
    }

    L.cd = now + SALVO_COOLDOWN;
    L.until = (L.age || 0) + SALVO_TICKS;
    jset("sk.loop." + name, L);

    var F = frame(p);

    snd(p.getWorld(), "minecraft:entity.wither.shoot", F.px, F.py, F.pz, 0.9, 0.7);
    snd(p.getWorld(), "minecraft:entity.guardian.attack", F.px, F.py, F.pz, 0.9, 0.5);

    return true;
}
```
