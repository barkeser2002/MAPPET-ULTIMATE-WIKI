# main.js — loadKey() (satır 27)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadKey(uuid) {
    try {
        var w = getWorld();
        var k = "athenaai_key_" + uuid;
        if (w.hasStoredData(k)) return w.getStoredData(k);
    } catch (e) {}
    return null;
}
```
