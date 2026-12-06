# codemanskilltree.js — roma() (satır 245)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function roma(n) {
    var R_ = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
    return n >= 0 && n <= 10 ? R_[n] : String(n);
}
```
