# eldrixkilik.js — formatSelectedText() (satır 472)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function formatSelectedText(name) {
    if (name === null || name === undefined || name === "") {
        return "§7Seçili Oyuncu: §f(yok)";
    }
    return "§7Seçili Oyuncu: §a" + name;
}
```
