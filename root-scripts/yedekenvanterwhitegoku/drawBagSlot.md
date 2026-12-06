# yedekenvanterwhitegoku.js — drawBagSlot() (satır 69)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawBagSlot(ui, g, inv, bag, view, slot) {
    var p = slotPosition(slot);
    var selected = view.source && view.source.area === slot.area && view.source.index === slot.index;
    var locked = slot.area === "bag" && bag.slots[String(slot.index)] !== undefined &&
        !bagStack(bag, slot.index);
    g.rect(p.x, p.y, 29, 19, (selected ? 0xffe8788c : locked ? 0xffae6545 : 0xff40303d) | 0);
    g.rect(p.x + 1, p.y + 1, 27, 17, (selected ? 0xff623142 : 0xff201a23) | 0);

    var stack = stackAt(inv, bag, slot);
    if (stack && !stack.isEmpty()) {
        var item = ui.item(stack.copy());
        item.rx(0.5, p.x + 6 - BAG.width / 2)
            .ry(0.5, p.y + 1 - BAG.height / 2).wh(16, 16);
    } else if (locked) {
        g.text("!", p.x + 12, p.y + 5, 0xffffa471 | 0);
    }
}
```
