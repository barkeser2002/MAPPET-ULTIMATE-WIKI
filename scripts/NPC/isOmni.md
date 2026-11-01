# NPC.js — isOmni() (satır 27)

[← NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOmni(e) {
    try { return e.getName() === "OMNI"; } catch(err) { return false; }
}
```
