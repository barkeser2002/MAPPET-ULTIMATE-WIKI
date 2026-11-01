# chroma_trail.js — startLoop() (satır 438)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](startLoop-5.md) · [sonraki](startLoop-7.md)

```javascript
        if (pp.getGameMode() === 3) return;     // spectator
        if (pp.getHp() <= 0) return;            // olu

        var ts = trailState(pp, st);
        if (!ts) return;

        var w = pp.getWorld();
        var dim = w.getDimensionId();
        var pos = pp.getPosition();
        var by = Math.floor(pos.y - FOOT_DROP);
        if (by < 1 || by > 254) return;
        // Ayak tam bir blogun ustunde degilse (soul sand, slab) koyma:
        // tam blok koyulursa oyuncu icine gomulur
        if (Math.abs(pos.y - (by + 1)) > FLUSH_EPS) return;

        // Hitbox'in 4 kosesinin altindaki bloklar (cogu zaman hepsi ayni blok)
        var seen = {};
        for (var sx = -1; sx <= 1; sx += 2) {
            for (var sz = -1; sz <= 1; sz += 2) {
                var bx = Math.floor(pos.x + sx * HALF_W);
                var bz = Math.floor(pos.z + sz * HALF_W);
                var k = keyOf(dim, bx, by, bz);
                if (seen[k]) continue;
                seen[k] = true;

                var owner = claims.get(k);
                if (owner !== null && owner !== undefined) {
                    if (String(owner) === token) refresh(k, t);
                    continue;   // baskasinin izi: dokunma
                }
                tryPlace(w, dim, bx, by, bz, k, ts, t);
            }
        }
    }

    // Oyuncu tarafi: ayar oku, gerekiyorsa blok koy. Iz acik mi dondurur.
    function handlePlayer(pp, t) {
        if (!pp) return false;   // cevrimdisi: sadece kuyruk toplanir

        var st = pp.getStates();
        if (st.getNumber(K_FLUSH) === 1) {
            st.setNumber(K_FLUSH, 0);
            st.setNumber(K_ON, 0);
```
