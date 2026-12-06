# test.js — yerindeCiz() (satır 2260)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function yerindeCiz(c, p, st) {
    try {
        var uc = p.getUIContext();
        if (!uc) return false;
        var panel = uc.get("panel");
        if (!panel) return false;
        panel.removeAll();
        cizPC(panel, p, st, -1, -1);
        return true;
    } catch (e) {
        return false;
    }
}
```
