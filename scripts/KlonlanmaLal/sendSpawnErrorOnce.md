# KlonlanmaLal.js — sendSpawnErrorOnce() (satır 761)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendSpawnErrorOnce(player, error) {
    var key = "klon_spawn_error_once";
    try {
        var states = player.getStates();
        if (states.getString(key) === String(error)) return;
        states.setString(key, String(error));
    } catch (e) {}

    try { player.send("\u00a7c[Klon] Spawn hatasi: " + error); } catch (e1) {}
}
```
