# arcade.js — fxTick() (satır 4159)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// 2048: yeni / birlesen karo vurgusunu kaldir
function fxTick(c)
{
    var p = resolvePlayer(c);

    if (p) Game2048.clearFx(c, p);
}
```
