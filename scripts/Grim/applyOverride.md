# Grim.js — applyOverride() (satır 237)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyOverride(c, viewer, targetName, url) {
    targetName = trim(String(targetName || ""));
    url = trim(String(url || ""));

    if (targetName.length === 0 || url.length === 0) {
        viewer.send("\u00a7cOyuncu ve URL gir.");
        return;
    }

    var target = findPlayer(c, targetName);
    if (!target) {
        viewer.send("\u00a7cOyuncu online degil: " + targetName);
        return;
    }

    if (target.isSame(viewer)) {
        viewer.send("\u00a7eKendi skinini bu sistemle degistirmene gerek yok.");
        return;
    }

    var testMorph = buildSkinMorph(target, url);
    if (!testMorph) {
        viewer.send("\u00a7c[Ayar] Bu oyuncunun aktif morph'u okunamadi. Bodypart korumak icin islem iptal.");
        return;
    }

    var s = loadState();
    var uuid = uuidOf(target);
    s.active = true;
    s.overrides[uuid] = {
        name: target.getName(),
        url: url,
        enabled: true,
        updatedAt: nowMs()
    };
    saveState(s);

    if (s.hidden[uuid]) {
        restoreTarget(viewer, target);
        delete s.hidden[uuid];
    }
    saveState(s);

    sendMorphToViewer(viewer, target, testMorph);
    startLoop(c, true);
    viewer.send("\u00a7d[Ayar] \u00a7f" + target.getName() + " \u00a77artik sadece sende bu skinle gorunecek.");
    c.getWorld().playSound("minecraft:block.note.pling", viewer.getPosition().x, viewer.getPosition().y, viewer.getPosition().z, 0.6, 1.8);
}
```
