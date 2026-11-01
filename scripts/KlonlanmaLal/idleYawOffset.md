# KlonlanmaLal.js — idleYawOffset() (satır 534)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function idleYawOffset(index) {
    var offsets = [-3, 3, -6, 6, -1, 1, -9, 9, -4, 4, -12, 12, -2, 2, -7, 7];
    return offsets[index % offsets.length];
}
```
