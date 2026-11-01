# chroma_trail.js — startLoop() (satır 438)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](startLoop-3.md) · [sonraki](startLoop-5.md)

```javascript
            out.push(it.dim + "," + it.x + "," + it.y + "," + it.z + "," + it.id + "," + it.meta + "," + it.pid + "," + it.pmeta + (it.strict ? ",s" : ""));
        }
        for (var i = head; i < queue.length; i++) if (!queue[i].dead) add(queue[i]);
        for (var j = 0; j < stuck.length; j++) add(stuck[j]);
        return out;
    }

    function saveServer() {
        writeList(sstates, S_PENDING + name, serialize());
        dirtyS = false;
    }

    function saveMirror(pp) {
        var st = pp.getStates();
        var list = serialize();
        writeList(st, K_PENDING, list);
        if (list.length === 0) {
            if (st.has(K_PENDING_SES)) st.reset(K_PENDING_SES);
        } else if (String(st.getString(K_PENDING_SES)) !== sessionId()) {
            st.setString(K_PENDING_SES, sessionId());
        }
        dirtyM = false;
    }

    function trailState(pp, st) {
        var spec = getSpec(st);
        var gm = pp.getGameMode();
        var k = spec.id + ":" + spec.meta + ":" + (gm === 1 ? "c" : "s");
        if (k !== trailKey) {
            trailKey = k;
            trail = trailError(spec.id, spec.meta, gm) ? null : makeState(spec.id, spec.meta);
        }
        return trail;
    }

    function refresh(k, t) {
        var old = mine[k];
        if (!old || t - old.t < REFRESH_MS) return;
        old.dead = true;
        var it = {
            k: k, dim: old.dim, x: old.x, y: old.y, z: old.z,
            id: old.id, meta: old.meta, ps: old.ps, pid: old.pid, pmeta: old.pmeta,
            t: t, dead: false
        };
        queue.push(it);
        mine[k] = it;
    }

    function neighborBlocked(w, x, y, z) {
```
