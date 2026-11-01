# Grim.js — main() (satır 60)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;

    var msg = "";
    try { msg = String(c.getValue("message") || ""); } catch (e) {}

    if (msg.length > 0 && msg.indexOf("!ayar") !== 0) return;

    try { c.cancel(); } catch (e1) {}

    if (!isOwner(p)) {
        if (msg.indexOf("!ayar") === 0) p.send("\u00a7cBu sistemi sadece " + OWNER + " kullanabilir.");
        return;
    }

    if (msg.length > 0) {
        handleChat(c, p, msg);
    } else {
        startLoop(c, false);
        openMenu(c, p);
    }
}
```
