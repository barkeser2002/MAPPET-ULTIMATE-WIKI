# Tetris.js — sfx() (satır 55)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function sfx(p, id, vol, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
}
```
