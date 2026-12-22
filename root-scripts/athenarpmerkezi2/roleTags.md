# athenarpmerkezi2.js — roleTags() (satır 323)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function roleTags(st, name)
{
    var r = rolesOf(st, name);
    var out = [];

    for (var i = 0; i < ROLE_KEYS.length; i++)
    {
        if (r.indexOf(ROLE_KEYS[i]) >= 0) out.push(ROLE_KEYS[i]);
    }

    return out;
}
```
