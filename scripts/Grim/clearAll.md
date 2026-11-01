# Grim.js — clearAll() (satır 325)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearAll(c, viewer) {
    var s = loadState();
    for (var uuid in s.hidden) {
        var target = c.getServer().getEntity(String(uuid));
        if (target && target.isPlayer()) {
            restoreTarget(viewer, target);
            sendOriginalMorphToViewer(viewer, target);
        }
    }

    for (var id in s.overrides) {
        var t = c.getServer().getEntity(String(id));
        if (t && t.isPlayer()) sendOriginalMorphToViewer(viewer, t);
    }

    saveState(defaultState());
    viewer.send("\u00a7a[Ayar] Tum kisisel skin ayarlari temizlendi.");
}
```
