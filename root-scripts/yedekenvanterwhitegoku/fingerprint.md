# yedekenvanterwhitegoku.js — fingerprint() (satır 40)

[← yedekenvanterwhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function fingerprint(stack) {
    return stack && !stack.isEmpty() ? String(stack.serialize().getNBTTagCompound()) : "";
}
```
