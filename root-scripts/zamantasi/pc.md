# zamantasi.js — pc() (satır 172)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pc(ex, x, y, z, col)
{
    ex.executeCommand("particle mobSpell " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}
```
