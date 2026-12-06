# doom.js — bosluk() (satır 612)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tam "px" piksellik bosluk: normal bosluk 4, kalin bosluk 5 piksel
function bosluk(px)
{
    if (px < 4) return "";

    var b = px % 4;
    var a = (px - 5 * b) / 4;

    if (a < 0) { a = Math.floor(px / 4); b = 0; }

    return (b > 0 ? "\u00a7l" + tekrar(" ", b) + "\u00a7r" : "") + tekrar(" ", a);
}
```
