# Darklord.js — inside() (satır 645)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function inside(point, x, y, w, h)
{
    return point && point.x >= x && point.x <= x + w && point.y >= y && point.y <= y + h;
}
```
