# Titanpoweramasyali.js — btn() (satır 328)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function btn(b, text, id, color, w, h)
{
    var x = b.button(text).id(id).h(h || 18).background(color === undefined ? BTN.neu : color);

    if (w) x.w(w);

    return x;
}
```
