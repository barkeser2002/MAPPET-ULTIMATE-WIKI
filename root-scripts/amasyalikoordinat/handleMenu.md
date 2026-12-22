# amasyalikoordinat.js — handleMenu() (satır 336)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleMenu(c) {
    try {
        handleMenuInner(c);
    } catch (err) {
        report(c, "menu", err);
    }
}
```
