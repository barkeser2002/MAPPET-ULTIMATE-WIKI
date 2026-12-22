# sez.js — doomGoster() (satır 312)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function doomGoster(S, w) {
    if (!S.doom) return;
    var d = S.doom;
    if (S.doomMorph) { try { w.displayMorph(S.doomMorph, 2, d.x, d.y, d.z, d.yaw, 0, CONFIG.doomOlcek, null); } catch (e) {} }
    else { for (var j = 0; j < 8; j++) toz(w, d.x + rnd(-0.4, 0.4), d.y + j * 0.3, d.z + rnd(-0.4, 0.4), 0.2, 0.9, 0.3, 1); }
    if (S.tick % 2 === 0) {
        var a = S.tick * 0.2;
        toz(w, d.x + Math.cos(a) * 0.9, d.y + 1 + Math.sin(S.tick * 0.1) * 0.8, d.z + Math.sin(a) * 0.9, 0.2, 1.0, 0.35, 1);
        fx(w, "happyVillager", d.x + rnd(-1, 1), d.y + rnd(0, 2.4), d.z + rnd(-1, 1), 1, 0, 0, 0, 0);
    }
}
```
