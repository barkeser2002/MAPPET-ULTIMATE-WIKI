# doom.js — boy() (satır 218)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function boy(e)
{
    try { var h = Number(e.getHeight()); return h > 0 ? h : 1.8; } catch (err) { return 1.8; }
}
```
