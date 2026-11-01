# NPC.js — isCommander() (satır 31)

[← NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function isCommander(name) {
    for (var i = 0; i < COMMANDERS.length; i++) {
        if (COMMANDERS[i] === name) return true;
    }
    return false;
}
```
