# codemanskilltree.js — acikArayuz() (satır 263)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function acikArayuz(p) {
    try {
        var uc = p.getUIContext();
        if (uc && !uc.isClosed() && uc.get("tik") && uc.get("bildirim")) return uc;
    } catch (e) {}
    return null;
}
```
