# Hector_Tudors.js — main() (satır 170)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    if (p.isSneaking()) {
        openMenu(c);          // EĞİL + SAĞ TIK -> seçim menüsü
    } else {
        castSelected(c);      // DÜZ SAĞ TIK   -> seçili yeteneği kullan
    }
}
```
