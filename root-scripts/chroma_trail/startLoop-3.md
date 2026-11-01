# chroma_trail.js — startLoop() (satır 438)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](startLoop-2.md) · [sonraki](startLoop-4.md)

```javascript
        if (r === -1) {
            // Claim kalir, kayit tekrar denenmek uzere bekler
            it.tries = (it.tries || 0) + 1;
            it.retryAt = t + RETRY_MS;
            stuck.push(it);
            return;
        }
        claims.remove(it.k);
        live--;
        changed();
    }

    function retryStuck(t, force) {
        if (stuck.length === 0) return;
        var list = stuck;
        stuck = [];
        var wait = [];
        for (var i = 0; i < list.length; i++) {
            var it = list[i];
            if (!force && (it.tries >= MAX_TRIES || it.retryAt > t)) wait.push(it);
            else restoreItem(it, t);
        }
        stuck = wait.concat(stuck);
    }

    function hasRetryable() {
        for (var i = 0; i < stuck.length; i++) if (stuck[i].tries < MAX_TRIES) return true;
        return false;
    }

    function flushAll(t) {
        var list = queue.slice(head);
        queue = [];
        head = 0;
        mine = {};
        for (var i = 0; i < list.length; i++) {
            if (!list[i].dead) restoreItem(list[i], t);
        }
        retryStuck(t, true);
    }

    // Sahibi cikti ya da boyut degistirdi: geride kalan boyutlardaki izi
    // hemen topla (chunk'lar henuz yukluyken, dunyayi tekrar tekrar
    // yuklemeden)
    function sweepAway(od, t) {
        for (var i = head; i < queue.length; i++) {
            var it = queue[i];
            if (it.dead) continue;
            if (od !== null && it.dim === od) continue;
            it.dead = true;   // FIFO bunu atlar
            restoreItem(it, t);
        }
    }

    function serialize() {
        var out = [];
        function add(it) {
```
