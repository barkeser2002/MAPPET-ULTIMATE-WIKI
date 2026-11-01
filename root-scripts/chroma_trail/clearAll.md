# chroma_trail.js — clearAll() (satır 419)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearAll(c, p) {
    var server = c.getServer();
    var st = p.getStates();
    var name = p.getName();
    st.setNumber(K_ON, 0);

    if (isLoopAlive(server, name)) {
        // Kuyruk loop'un elinde: bir sonraki tick'te hepsini geri koyar
        st.setNumber(K_FLUSH, 1);
        mappet.set(G_COUNT + name, 0);
    } else {
        recoverPlayer(server, p);
    }
    p.sendActionBar("§7Chroma iz §cKAPALI §8| §atum bloklar geri kondu");
}
```
