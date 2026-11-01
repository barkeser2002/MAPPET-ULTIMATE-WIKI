# Grim.js — sendMorphToViewer() (satır 426)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendMorphToViewer(viewer, target, morph) {
    if (!viewer || !target || !morph) return false;
    if (!viewerCanTrack(viewer, target)) return false;

    try {
        MetamorphDispatcher.sendTo(new PacketMorphPlayer(getEntityId(target), morph), getMcPlayer(viewer));
        return true;
    } catch (e1) {
        try {
            var packet = new PacketMorphPlayer(getEntityId(target), morph);
            MetamorphDispatcher.DISPATCHER.sendTo(packet, getMcPlayer(viewer));
            return true;
        } catch (e2) {}
    }
    return false;
}
```
