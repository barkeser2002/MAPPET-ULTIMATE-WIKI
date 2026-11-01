# Grim.js — sendOriginalMorphToViewer() (satır 443)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function sendOriginalMorphToViewer(viewer, target) {
    if (!viewer || !target) return false;
    if (!viewerCanTrack(viewer, target)) return false;

    var morph = null;
    try { morph = target.getMorph(); } catch (e1) {}

    try {
        MetamorphDispatcher.sendTo(new PacketMorphPlayer(getEntityId(target), morph), getMcPlayer(viewer));
        return true;
    } catch (e2) {
        try {
            var packet = new PacketMorphPlayer(getEntityId(target), morph);
            MetamorphDispatcher.DISPATCHER.sendTo(packet, getMcPlayer(viewer));
            return true;
        } catch (e3) {}
    }

    return false;
}
```
