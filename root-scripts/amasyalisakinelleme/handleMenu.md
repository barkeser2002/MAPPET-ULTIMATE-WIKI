# amasyalisakinelleme.js — handleMenu() (satır 278)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMenu(c) {
    try {
        handleMenuInner(c);
    } catch (err) {
        report(c, "menu", err);
    }
}
```
