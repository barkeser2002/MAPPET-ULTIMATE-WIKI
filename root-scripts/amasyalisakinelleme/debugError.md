# amasyalisakinelleme.js — debugError() (satır 1275)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function debugError(err) {
    if (!CFG.LOG) {
        return;
    }

    try {
        mappet.getLogger().warning("[SariGozler] HATA: " + err);
    } catch (ex) {
    }
}
```
