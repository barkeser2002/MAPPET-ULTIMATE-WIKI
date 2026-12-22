# KaranlikPortalPolat.js — buildMorph() (satır 361)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  PORTAL GÖRÜNTÜSÜ
// ---------------------------------------------------
function buildMorph(rx, ry, rz, url) {
    return mappet.createMorph(
        '{RemoveParentSpace:1b,Pose:{P:[0.0f,' + IMG_Y.toFixed(3) + 'f,0.0f],'
      + 'R:[' + rx.toFixed(3) + 'f,' + ry.toFixed(3) + 'f,' + rz.toFixed(3) + 'f],'
      + 'S:[' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f,' + SCALE.toFixed(1) + 'f]},'
      + 'Texture:"' + url + '",Name:"blockbuster.image",ForcedSettings:0b}'
    );
}
```
