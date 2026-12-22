# amasyalisakinelleme.js — yeBoot() (satır 96)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Giriş / sunucu başlangıcı tetikleyicisi için
function yeBoot(c) {
    try {
        ensureLoop(c);
    } catch (err) {
        report(c, "boot", err);
    }
}
```
