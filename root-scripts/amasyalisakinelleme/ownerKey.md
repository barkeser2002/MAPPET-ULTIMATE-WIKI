# amasyalisakinelleme.js — ownerKey() (satır 472)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KAYIT (kim kimi dondurdu) - sunucu state'inde
// ---------------------------------------------------------------------
function ownerKey(owner) {
    return "ye_t_" + String(owner).replace(/[^A-Za-z0-9_]/g, "_");
}
```
