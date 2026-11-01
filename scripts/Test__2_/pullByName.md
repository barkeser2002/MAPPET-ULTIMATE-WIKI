# Test (2).js — pullByName() (satır 336)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function pullByName(c, owner, targetName) {
    var target = c.getServer().getPlayer(targetName);
    if (!target) {
        owner.send("\u00a7cOyuncu online degil: " + targetName);
        return;
    }

    var s = loadState();
    var uuid = uuidOf(target);
    if (!s.locked[uuid]) {
        owner.send("\u00a7eBu oyuncu tuzakta degil.");
        return;
    }

    var from = target.getPosition();
    var dest = owner.getPosition();
    blinkEffect(c, from.x, from.y + 1, from.z);

    s.locked[uuid] = locOf(owner);
    saveState(s);

    unlockPosition(target);
    target.setPosition(dest.x, dest.y, dest.z);
    lockPosition(target, dest.x, dest.y, dest.z);

    blinkEffect(c, dest.x, dest.y + 1, dest.z);
    owner.send("\u00a77" + target.getName() + " yanina cekildi.");
}
```
