# Darklord.js — roleFromEyeCommand() (satır 740)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleFromEyeCommand(key)
{
    for (var i = 0; i < MEMBERS.length; i++)
    {
        if (key === MEMBERS[i].command) return MEMBERS[i];
    }

    return null;
}
```
