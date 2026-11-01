# chroma_trail.js — toggleTrail() (satır 390)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggleTrail(c, p) {
    var server = c.getServer();
    var st = p.getStates();
    var name = p.getName();
    var alive = isLoopAlive(server, name);

    if (alive && st.getNumber(K_ON) === 1) {
        st.setNumber(K_ON, 0);
        p.sendActionBar("§7Chroma iz §cKAPALI §8| §7kuyruk " + getLife(st) + " sn icinde toplanir");
        p.playStaticSound("minecraft:block.note.pling", 0.6, 0.7);
        return null;
    }

    var spec = getSpec(st);
    var err = trailError(spec.id, spec.meta, p.getGameMode());
    if (err) {
        p.send("§c[Chroma Iz] " + err + " §7(egilip sag tikla, menuden duzelt)");
        return err;
    }

    st.setNumber(K_ON, 1);
    if (st.getNumber(K_FLUSH) !== 0) st.setNumber(K_FLUSH, 0);
    if (!alive) startLoop(c, name);

    p.sendActionBar("§7Chroma iz §aACIK §8| §f" + spec.id + ":" + spec.meta + " §8| §7" + getLife(st) + " sn");
    p.playStaticSound("minecraft:block.note.pling", 0.6, 1.6);
    return null;
}
```
