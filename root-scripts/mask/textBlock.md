# mask.js — textBlock() (satır 830)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function textBlock(col, text, color, bg)
{
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 80) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x1c1030) : bg);
}
```
