# amasyalikoordinat.js — log() (satır 518)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  LOG / HATA
// ---------------------------------------------------------------------
function log(text) {
    if (!CFG.LOG) {
        return;
    }

    try {
        mappet.getLogger().info("[KoordinatBul] " + text);
    } catch (ex) {
    }
}
```
