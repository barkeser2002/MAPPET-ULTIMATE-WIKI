# codemanmarketyonetimpaneli.js — onizleme() (satır 214)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

```javascript
function onizleme(comp, s) {
    if (!comp) return;
    var it = itemOlustur(s);
    if (it) { comp.stack(it); comp.visible(true); } else comp.visible(false);
}
```
