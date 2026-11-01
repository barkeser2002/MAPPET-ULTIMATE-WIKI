# Darklord.js — isDomainOwnerDead() (satır 2345)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function isDomainOwnerDead(c, domain)
{
    var owner = findPlayer(c, String(domain.owner || ""));
    if (!owner) return false;

    try { if (owner.isDead && owner.isDead()) return true; } catch (e1) {}

    var hp = getHpSafe(owner);
    return isFinite(hp) && hp <= 0;
}
```
