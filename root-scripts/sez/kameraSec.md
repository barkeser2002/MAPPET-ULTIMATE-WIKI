# sez.js — kameraSec() (satır 254)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function kameraSec(sc, t) {
    var acc = 0;
    for (var i = 0; i < sc.shots.length; i++) {
        var s = sc.shots[i];
        if (t < acc + s.N || i === sc.shots.length - 1) return kare(s.sh, sinirla((t - acc) / Math.max(1, s.N - 1), 0, 1));
        acc += s.N;
    }
    return { x: 0, y: 80, z: 0, yaw: 0, pitch: 0 };
}
```
