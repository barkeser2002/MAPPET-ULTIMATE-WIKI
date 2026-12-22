# NPCPolat.js — resolveHedef() (satır 840)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolveHedef(c, uuid)
{
    uuid = String(uuid || "");

    if (uuid.length === 0) return null;

    var server = c.getServer();

    if (!server.entityExists(uuid)) return null;

    var e = server.getEntity(uuid);

    if (e === null || e === undefined) return null;
    if (e.getHp() <= 0) return null;

    return e;
}
```
