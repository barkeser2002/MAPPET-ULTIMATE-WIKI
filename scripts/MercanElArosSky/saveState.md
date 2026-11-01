# MercanElArosSky.js — saveState() (satır 90)

[← MercanElArosSky.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveState(uuid, ticks)
{
    mappet.set(STATE_KEY, {
        uuid: String(uuid),
        ticks: ticks
    });
}
```
