# Grim.js — handleChat() (satır 84)

[← Grim.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleChat(c, p, msg) {
    var text = trim(msg.substring("!ayar".length));
    if (text.length === 0) {
        openMenu(c, p);
        return;
    }

    var parts = text.split(/\s+/);
    var first = lower(parts[0]);

    if (first === "panic" || first === "fix") {
        panic(c);
        return;
    }

    if (first === "reset" || first === "sil") {
        if (parts.length < 2) {
            p.send("\u00a7cKullanim: !ayar reset <oyuncu>");
            return;
        }
        resetOverride(c, p, parts[1]);
        return;
    }

    if (first === "temiz" || first === "clear" || first === "resetall") {
        clearAll(c, p);
        return;
    }

    if (parts.length < 2) {
        p.send("\u00a7cKullanim: !ayar <oyuncu> <skin_url>");
        return;
    }

    var targetName = parts[0];
    var url = text.substring(targetName.length);
    url = trim(url);
    applyOverride(c, p, targetName, url);
}
```
