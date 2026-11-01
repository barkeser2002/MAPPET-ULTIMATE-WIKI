# Darklord.js — canUseEye() (satır 719)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function canUseEye(p, role)
{
    if (!isMemberPlayer(p.getName())) return false;
    if (isAdmin(p)) return true;
    return equalsName(p.getName(), role.player);
}
```
