# MercanRey5.js — releaseState() (satır 142)

[← MercanRey5.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseState(c)
{
    var state = mappet.get(STATE_KEY);

    if (state == null)
    {
        return;
    }

    var frozen = state.frozen || {};

    for (var uuid in frozen)
    {
        if (Object.prototype.hasOwnProperty.call(frozen, uuid))
        {
            releaseEntity(c.getServer().getEntity(String(uuid)), frozen[uuid]);
        }
    }

    mappet.set(STATE_KEY, null);
}
```
