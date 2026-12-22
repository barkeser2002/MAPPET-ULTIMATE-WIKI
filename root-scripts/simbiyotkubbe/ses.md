# simbiyotkubbe.js — ses() (satır 146)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(p, olay, vol, ton)
{
    try
    {
        var pos = p.getPosition();

        p.playSound(olay, pos.x, pos.y, pos.z, vol, ton);
    }
    catch (err) { }
}
```
