# portalgunwhiteezoic.js — drawPortalCard() (satır 164)

[← portalgunwhiteezoic.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawPortalCard(panel, x, title, point, color) {
    panel.rect(x, 46, 132, 39, 0xff111424 | 0);
    panel.rect(x, 46, 2, 39, color | 0);
    panel.text(title, x + 10, 54, color | 0);

    var position = point
        ? Math.floor(point.x) + ", " + point.y + ", " + Math.floor(point.z)
        : "Henüz kurulmadı";

    panel.text(position, x + 10, 69, 0xffdfd8ec | 0);
}
```
