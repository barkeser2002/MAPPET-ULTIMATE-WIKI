# atari.js — sfx() (satır 50)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function sfx(p, id, vol, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
}
```
