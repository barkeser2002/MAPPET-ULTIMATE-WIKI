# thanosay.js — textBlock() (satır 1121)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function textBlock(col, text, color, bg)
{
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 76) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x1c1840) : bg);
}
```
