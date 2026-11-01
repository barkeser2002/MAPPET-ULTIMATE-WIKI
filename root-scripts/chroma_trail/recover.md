# chroma_trail.js — recover() (satır 365)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function recover(c) {
    var server = c.getServer();
    recoverAfterBoot(server);
    var p = c.getPlayer();
    if (p) recoverPlayer(server, p);
}
```
