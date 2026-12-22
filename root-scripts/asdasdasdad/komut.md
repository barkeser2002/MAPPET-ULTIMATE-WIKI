# asdasdasdad.js — komut() (satır 136)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function komut(c, cmd) {
    try { c.getServer().executeCommand(cmd); return true; } catch (e) {}
    try { mappet.executeCommand(cmd); return true; } catch (e2) {}
    return false;
}
```
