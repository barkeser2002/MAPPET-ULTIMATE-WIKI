# eldrixkilik.js — formatPreviewCaption() (satır 479)

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function formatPreviewCaption(name) {
    if (name === null || name === undefined || name === "") {
        return "§8Önizleme bekleniyor...";
    }
    return "§8Önizleniyor: §7" + name;
}
```
