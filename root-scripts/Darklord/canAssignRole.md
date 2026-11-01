# Darklord.js — canAssignRole() (satır 714)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function canAssignRole(p, role)
{
    return isAdmin(p) || equalsName(p.getName(), role.player);
}
```
