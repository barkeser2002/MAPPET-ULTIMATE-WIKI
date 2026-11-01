# main.js — chat() (satır 66)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function chat(e) {
    var msg = e.getMessage();
    if (!msg) return;
    var t = msg.trim().toLowerCase();
    if (t === "!ai" || t === "!athenaai" || t === "!menu") {
        e.setCancelled(true);
        openGui(e.player);
    }
}
```
