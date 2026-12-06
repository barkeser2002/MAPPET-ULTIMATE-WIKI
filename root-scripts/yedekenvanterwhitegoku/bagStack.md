# yedekenvanterwhitegoku.js — bagStack() (satır 44)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function bagStack(bag, index) {
    var raw = bag.slots[String(index)];
    if (raw === undefined) return null;
    if (typeof raw !== "string" || !raw.length) return null;
    var stack = mappet.createItemNBT(raw);
    return stack && !stack.isEmpty() ? stack : null;
}
```
