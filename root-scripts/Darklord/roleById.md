# Darklord.js — roleById() (satır 760)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleById(id)
{
    for (var i = 0; i < MEMBERS.length; i++)
    {
        if (MEMBERS[i].id === id) return MEMBERS[i];
    }

    return null;
}
```
