# evren.js — sfx() (satır 144)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function sfx(p, id, vol, pitch)
{
    if (!CFG.SOUNDS) return;

    try
    {
        var pos = p.getPosition();

        p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
    }
    catch (e) { }
}
```
