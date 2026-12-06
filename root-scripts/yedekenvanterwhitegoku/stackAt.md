# yedekenvanterwhitegoku.js — stackAt() (satır 52)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function stackAt(inv, bag, slot) {
    return slot.area === "bag" ? bagStack(bag, slot.index) : inv.getStack(slot.index);
}
```
