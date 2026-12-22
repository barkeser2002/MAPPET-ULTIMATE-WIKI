# m3rhaba.js — uzuvDonusum() (satır 281)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function uzuvDonusum(P) {
    return {
        anchor: {
            x: P.arx,
            y: P.ary,
            z: P.arz,
            sabit: false
        },
        body: {
            x: P.bx,
            y: P.by,
            z: P.bz,
            sabit: false
        },
        head: {
            x: P.hx,
            y: P.hy,
            z: P.hz,
            sabit: false
        },
        right_arm: {
            x: -P.rax,
            y: P.ray,
            z: P.raz,
            sabit: true
        },
        left_arm: {
            x: -P.lax,
            y: P.lay,
            z: -P.laz,
            sabit: true
        },
        right_leg: {
            x: -P.rlx,
            y: P.rly,
            z: P.rlz,
            sabit: true
        },
        left_leg: {
            x: -P.llx,
            y: P.lly,
            z: -P.llz,
            sabit: true
        }
    };
}
```
