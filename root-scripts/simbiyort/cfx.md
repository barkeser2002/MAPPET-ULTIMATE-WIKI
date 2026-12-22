# simbiyort.js — cfx() (satır 76)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// renkli parçacık (RGB)
function cfx(e, dx, dy, dz, col)
{
    e.executeCommand("particle mobSpell " + rel(dx) + " " + rel(dy) + " " + rel(dz)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}
```
