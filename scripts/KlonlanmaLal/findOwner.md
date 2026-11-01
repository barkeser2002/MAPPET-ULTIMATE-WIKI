# KlonlanmaLal.js — findOwner() (satır 629)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function findOwner(c, name) {
    try {
        var p = c.getServer().getPlayer(name);
        if (p) return p;
    } catch (e1) {}

    for (var i = 0; i < OWNER_ALIASES.length; i++) {
        try {
            var a = c.getServer().getPlayer(OWNER_ALIASES[i]);
            if (a) return a;
        } catch (e2) {}
    }

    return null;
}
```
