# knullarmy.js — acfx() (satır 144)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function acfx(c, x, y, z, col)
{
    c.executeCommand("particle mobSpell " + x.toFixed(2) + " " + y.toFixed(2) + " " + z.toFixed(2)
        + " " + col[0] + " " + col[1] + " " + col[2] + " 1 0");
}
```
