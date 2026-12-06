# test.js — dosyaBoyut() (satır 618)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function dosyaBoyut(f) {
    if (!f) return 0;
    if (f.tur === "folder") return 0;
    return String(f.icerik || "").length;
}
```
