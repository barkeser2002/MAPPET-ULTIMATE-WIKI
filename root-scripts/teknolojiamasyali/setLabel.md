# teknolojiamasyali.js — setLabel() (satır 1606)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function setLabel(ctx, id, text)
{
    try { ctx.get(id).label(text); } catch (err) { }
}
```
