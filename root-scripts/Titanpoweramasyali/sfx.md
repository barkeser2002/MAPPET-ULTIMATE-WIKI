# Titanpoweramasyali.js — sfx() (satır 97)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function sfx(p, id, vol, pitch)
{
    try
    {
        var pos = p.getPosition();

        p.playSound(id, pos.x, pos.y, pos.z, vol, pitch);
    }
    catch (e) {}
}
```
