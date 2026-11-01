# main.js — saveKey() (satır 35)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveKey(uuid, key) {
    try {
        var w = getWorld();
        w.setStoredData("athenaai_key_" + uuid, key);
    } catch (e) {}
}
```
