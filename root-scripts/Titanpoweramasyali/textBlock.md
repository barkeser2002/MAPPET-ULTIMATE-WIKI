# Titanpoweramasyali.js — textBlock() (satır 658)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function textBlock(col, text, color, bg)
{
    return col.text(text).h(Math.max(16, 12 * Math.ceil(text.length / 72) + 4)).color(color, false).background(bg === undefined ? C(0x44, 0x24, 0x18) : bg);
}
```
