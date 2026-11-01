# KlonlanmaLal.js — isOwner() (satır 677)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOwner(p) {
    if (!p) return false;

    var name = lower(p.getName());
    if (name === lower(OWNER)) return true;

    for (var i = 0; i < OWNER_ALIASES.length; i++) {
        if (name === lower(OWNER_ALIASES[i])) return true;
    }

    return false;
}
```
