# athenaarena.js — textBlock() (satır 1484)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- sayfalar
function textBlock(col, text, color, bg)
{
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 62) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x1c1218) : bg);
}
```
