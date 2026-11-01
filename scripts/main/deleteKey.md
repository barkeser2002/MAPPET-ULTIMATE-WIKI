# main.js — deleteKey() (satır 41)

[← main.js](index.md) · [← Master](../../wiki.md)

```javascript
function deleteKey(uuid) {
    try { getWorld().removeStoredData("athenaai_key_" + uuid); } catch (e) {}
}
```
