# Darklord.js — roleByPlayer() (satır 750)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleByPlayer(name)
{
    for (var i = 0; i < MEMBERS.length; i++)
    {
        if (equalsName(name, MEMBERS[i].player)) return MEMBERS[i];
    }

    return null;
}
```
