# chroma_trail.js — recoverPlayer() (satır 315)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function recoverPlayer(server, p) {
    var name = p.getName();
    if (isLoopAlive(server, name)) return;

    var sst = server.getStates();
    if (sst.has(S_PENDING + name)) {
        writeList(sst, S_PENDING + name, restoreFromString(server, sst.getString(S_PENDING + name), name, true));
    }

    var pst = p.getStates();
    if (pst.has(K_PENDING)) {
        var stamp = pst.has(K_PENDING_SES) ? String(pst.getString(K_PENDING_SES)) : "";
        var done = sst.has(S_MIRROR_DONE + name) ? String(sst.getString(S_MIRROR_DONE + name)) : "";
        var keep = [];
        if (stamp !== sessionId() && stamp !== done) {
            keep = restoreFromString(server, pst.getString(K_PENDING), name, true);
        }
        writeList(pst, K_PENDING, keep);
        if (keep.length === 0 && pst.has(K_PENDING_SES)) pst.reset(K_PENDING_SES);
    }
    if (sst.has(S_MIRROR_DONE + name)) sst.reset(S_MIRROR_DONE + name);
}
```
