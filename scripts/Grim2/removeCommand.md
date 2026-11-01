# Grim2.js — removeCommand() (satır 478)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

```javascript
function removeCommand(msg) {
    msg = trim(msg);
    var lowerMsg = lower(msg);
    if (lowerMsg.indexOf("acil") === 0) return msg.substring(4);
    if (lowerMsg.indexOf("a\u00e7\u0131l") === 0) return msg.substring(4);
    return msg;
}
```
