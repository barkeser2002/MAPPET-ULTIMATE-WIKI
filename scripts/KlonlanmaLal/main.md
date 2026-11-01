# KlonlanmaLal.js — main() (satır 71)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = getPlayer(c);
    if (!p || !p.isPlayer()) return;

    var raw = readCommandText(c);
    if (raw.length > 0) {
        var parsed = parseCommand(raw);
        if (!parsed) return;

        try {
            handleCommand(c, p, parsed.args);
        } catch (err) {
            p.send("\u00a7c[Klon] Komut hatasi: " + err);
        }
        return;
    }

    try {
        spawnClones(c, p, DEFAULT_COUNT, true);
    } catch (err2) {
        p.send("\u00a7c[Klon] Baslatma hatasi: " + err2);
    }
}
```
