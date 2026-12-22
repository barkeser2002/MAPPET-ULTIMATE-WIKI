# guas.js — butonRect() (satır 83)

[← guas.js](index.md) · [← Master](../../wiki.md)

```javascript
function butonRect(i) {
    var kat = GUCLER[i].kat;
    var ilk = kategoriIlk(kat);

    return {
        x: COL_X[kat],
        y: ROW_Y0 + (i - ilk) * ROW_PITCH,
        w: COL_W,
        h: ROW_H
    };
}
```
