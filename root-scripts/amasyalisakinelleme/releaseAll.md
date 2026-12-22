# amasyalisakinelleme.js — releaseAll() (satır 996)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseAll(c, ownerName, announce) {
    var ids = getTargets(c, ownerName);
    var server = c.getServer();

    for (var i = 0; i < ids.length; i++) {
        try {
            if (server.entityExists(ids[i])) {
                releaseEntity(c, server.getEntity(ids[i]), announce);
            }
        } catch (ex) {
        }
    }

    setTargets(c, ownerName, []);
}
```
