# amasyalisakinelleme.js — logAction() (satır 1264)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function logAction(type, text) {
    if (!CFG.LOG) {
        return;
    }

    try {
        mappet.getLogger().info("[SariGozler] " + type + ": " + text);
    } catch (ex) {
    }
}
```
