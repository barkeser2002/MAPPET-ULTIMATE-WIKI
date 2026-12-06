# codemanskilltree.js — poseResim() (satır 1592)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Zirve sinemasi: ay dalin rengine boyanir, muhur hizla doner, ekran guclu parlar.
function poseResim(tex, renk, aci, olcek, anim) {
    return '{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + tex + '.png",Color:' + renk +
        ',Pose:{R:[0.0f,0.0f,' + aci + '.0f],S:[' + olcek + 'f,' + olcek + 'f,' + olcek + 'f]}' +
        (anim ? ',Animation:{Animates:1b,Duration:' + anim + '}' : '') + '}';
}
```
