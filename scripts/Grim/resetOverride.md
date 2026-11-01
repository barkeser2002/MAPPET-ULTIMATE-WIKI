# Grim.js — resetOverride() (satır 286)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function resetOverride(c, viewer, targetName) {
    targetName = trim(String(targetName || ""));
    if (targetName.length === 0) {
        viewer.send("\u00a7cReset icin oyuncu adi yaz.");
        return;
    }

    var s = loadState();
    var target = findPlayer(c, targetName);
    var removed = false;

    if (target) {
        var uuid = uuidOf(target);
        if (s.overrides[uuid]) {
            delete s.overrides[uuid];
            removed = true;
        }
        if (s.hidden[uuid]) {
            restoreTarget(viewer, target);
            delete s.hidden[uuid];
        } else {
            restoreTarget(viewer, target);
        }
        sendOriginalMorphToViewer(viewer, target);
    } else {
        for (var id in s.overrides) {
            if (lower(s.overrides[id].name) === lower(targetName)) {
                delete s.overrides[id];
                delete s.hidden[id];
                removed = true;
            }
        }
    }

    if (!hasEnabledOverrides(s)) s.active = false;
    saveState(s);
    viewer.send(removed ? "\u00a7a[Ayar] Resetlendi: " + targetName : "\u00a7e[Ayar] Kayit yok: " + targetName);
}
```
