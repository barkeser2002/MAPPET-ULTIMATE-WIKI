# codemanskilltree.js — parcacik() (satır 1579)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcacik(p, sekme) {
    var pc = PARCACIK[sekme] || ["kivilcim", 500, 1], renk = argbInt(200, 0xffffff);
    hudParca(p, CFG.hudParcacik, '{Name:"sequencer",List:[' +
        '{Morph:{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + pc[0] + '.png",Color:' + renk + ',OffsetY:0.0f},Duration:0.0f,SetDuration:1b},' +
        '{Morph:{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + pc[0] + '.png",Color:' + renk + ',OffsetY:' + (2048 * pc[2]) +
        '.0f,Animation:{Animates:1b,Duration:' + pc[1] + '}},Duration:' + pc[1] + '.0f,SetDuration:1b}]}');
}
```
