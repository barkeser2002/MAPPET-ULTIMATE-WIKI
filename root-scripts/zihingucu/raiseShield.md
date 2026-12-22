# zihingucu.js — raiseShield() (satır 334)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function raiseShield(c, p)
{
    var now = worldTime(p), st = p.getStates();

    if (shieldOn(p)) return false;

    if (now < st.getNumber("mz.lock"))
    {
        p.send(CHAT + "\u00a7cKalkan hen\u00fcz toparlanm\u0131yor (" + Math.ceil((st.getNumber("mz.lock") - now) / 20) + " sn).");

        return false;
    }

    if (focusSync(p) < SHIELD_MIN)
    {
        p.send(CHAT + "\u00a7cKalkan i\u00e7in yeterli odak\u0131n yok.");

        return false;
    }

    st.setNumber("mz.shield", 1);
    ensureLoop(c, p);

    var pos = p.getPosition();

    if (pcfg(p, "snd") > 0) snd(p.getWorld(), "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.5, 1.8);

    p.sendTitle("\u00a7dZ\u0130H\u0130NSEL KALKAN");
    p.sendSubtitle("\u00a77Mod: " + MODE_NAMES[smode(p)]);

    return true;
}
```
