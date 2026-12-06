# yedekenvanterwhitegoku.js — withCount() (satır 209)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function withCount(stack, count) {
    if (count === 0) return mappet.createItem("minecraft:air");
    var copy = stack.copy();
    copy.setCount(count);
    return copy;
}
```
