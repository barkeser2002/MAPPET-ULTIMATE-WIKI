# chroma_trail.js — statusText() (satır 816)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function statusText(server, p) {
    var name = p.getName();
    var n = 0;
    if (isLoopAlive(server, name)) n = Number(mappet.get(G_COUNT + name) || 0);
    return "§7Durum: " + (isOn(server, p) ? "§aACIK" : "§cKAPALI") + " §8| §7bekleyen blok: §f" + n;
}
```
