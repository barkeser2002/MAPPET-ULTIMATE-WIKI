# Lal2.js — removeCommand() (satır 479)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

```javascript
function removeCommand(msg) {
    msg = trim(msg);
    var lowerMsg = lower(msg);
    if (lowerMsg.charAt(0) === "!") {
        msg = trim(msg.substring(1));
        lowerMsg = lower(msg);
    }
    if (lowerMsg.indexOf("kapla") === 0) return msg.substring(5);
    return msg;
}
```
