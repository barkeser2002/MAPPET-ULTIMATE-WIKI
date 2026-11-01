# Darklord.js — roleForFingerprint() (satır 726)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleForFingerprint(state, fingerprint)
{
    if (!state || !fingerprint) return null;

    for (var i = 0; i < MEMBERS.length; i++)
    {
        var role = MEMBERS[i];
        var eye = state.eyes[role.id];
        if (eye && eye.fingerprint === fingerprint) return role;
    }

    return null;
}
```
