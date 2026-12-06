# yedekenvanterwhitegoku.js — slotPosition() (satır 62)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function slotPosition(slot) {
    var row = slot.area === "bag" ? Math.floor(slot.index / 9)
        : slot.index < 9 ? 3 : Math.floor((slot.index - 9) / 9);
    return {x: BAG.x + slot.index % 9 * BAG.slot,
        y: (slot.area === "bag" ? BAG.bagY : BAG.inventoryY) + row * 21};
}
```
