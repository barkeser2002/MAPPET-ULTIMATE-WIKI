# codemanskilltree.js — hudResim() (satır 1570)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudResim(tex, renk, anim) {
    return '{Name:"blockbuster.image",Texture:"' + CFG.doku + 'hud/' + tex + '.png",Color:' + renk +
        (anim ? ',Animation:{Animates:1b,Duration:' + anim + '}' : '') + '}';
}
```
