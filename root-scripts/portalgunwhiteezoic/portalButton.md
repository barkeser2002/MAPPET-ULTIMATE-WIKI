# portalgunwhiteezoic.js — portalButton() (satır 176)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalButton(ui, id, label, x, y, width, active, color) {
    var button = ui.button(label);
    button.background(((active ? color : 0x292a3d) | 0xff000000) | 0);
    button.id("portal_" + id).rx(0.5, x - 151).ry(0.5, y - 92).wh(width, 22);
}
```
