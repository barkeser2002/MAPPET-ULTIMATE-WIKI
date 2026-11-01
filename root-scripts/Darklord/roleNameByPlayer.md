# Darklord.js — roleNameByPlayer() (satır 3391)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleNameByPlayer(name)
{
    var role = roleByPlayer(name);
    return role ? role.rp : name;
}
```
