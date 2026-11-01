# chroma_trail.js — recoverAfterBoot() (satır 294)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function recoverAfterBoot(server) {
    if (mappet.get(G_BOOT)) return;
    mappet.set(G_BOOT, true);
    sessionId();

    var states = server.getStates();
    var keys = [];
    var it = states.keys().iterator();
    while (it.hasNext()) {
        var k = String(it.next());
        if (k.indexOf(S_PENDING) === 0) keys.push(k);
    }
    for (var i = 0; i < keys.length; i++) {
        writeList(states, keys[i], restoreFromString(server, states.getString(keys[i]), null, true));
    }
}
```
