# yedekenvanterwhitegoku.js — clickedSlot() (satır 126)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function clickedSlot(ui) {
    var coordinates = ui.getData().getList("bag_grid");
    var x = Math.floor(Number(coordinates.getFloat(0)));
    var y = Math.floor(Number(coordinates.getFloat(1)));
    var offset = x - BAG.x;
    if (!isFinite(x) || !isFinite(y) || offset < 0 || offset >= 9 * BAG.slot ||
        offset % BAG.slot >= 29) return null;

    var col = Math.floor(offset / BAG.slot);
    var bagY = y - BAG.bagY;
    var invY = y - BAG.inventoryY;
    if (bagY >= 0 && bagY < 63 && bagY % 21 < 19) {
        return {area: "bag", index: Math.floor(bagY / 21) * 9 + col};
    }
    if (invY >= 0 && invY < 84 && invY % 21 < 19) {
        return {area: "inv", index: (Math.floor(invY / 21) + 1) % 4 * 9 + col};
    }
    return null;
}
```
