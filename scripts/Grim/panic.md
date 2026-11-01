# Grim.js — panic() (satır 344)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function panic(c) {
    var p = c.getSubject();
    if (!p || !isOwner(p)) return;

    var players = getPlayers(c);
    for (var i = 0; i < players.length; i++) {
        if (!players[i].isSame(p)) {
            restoreTarget(p, players[i]);
            sendOriginalMorphToViewer(p, players[i]);
        }
    }

    saveState(defaultState());
    mappet.set(RUN_KEY, 0);
    p.send("\u00a7a[Ayar] Panic restore tamam. Kaybolan oyuncular geri cagrildi.");
}
```
