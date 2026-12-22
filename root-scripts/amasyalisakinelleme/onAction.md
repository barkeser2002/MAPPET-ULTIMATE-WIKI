# amasyalisakinelleme.js — onAction() (satır 1099)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  OLAY TABANLI KİLİT (güç scriptlerinin tetikleyicilerine bağla)
// ---------------------------------------------------------------------
// Donuk oyuncunun yaptığı olayı iptal eder
function onAction(c) {
    try {
        var p = c.getSubject();

        if (p !== null && p !== undefined && isFrozenFlag(p)) {
            c.cancel();
        }
    } catch (ex) {
    }
}
```
