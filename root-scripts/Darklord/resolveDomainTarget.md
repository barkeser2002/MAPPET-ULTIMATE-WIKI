# Darklord.js — resolveDomainTarget() (satır 2095)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolveDomainTarget(c, p, msg)
{
    var tail = trim(commandTail(msg || ""));
    if (tail.length > 0)
    {
        var byName = findPlayerLoose(c, tail);
        if (byName) return byName;
    }

    var ray = getRayEntity(p, 32);
    if (ray && ray.getName)
    {
        var rayPlayer = findPlayerLoose(c, ray.getName());
        if (rayPlayer) return rayPlayer;
    }

    return null;
}
```
