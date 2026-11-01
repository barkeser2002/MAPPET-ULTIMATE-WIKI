# Darklord.js — bloodHeightText() (satır 1906)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function bloodHeightText(dy)
{
    dy = Math.round(Number(dy || 0));
    if (dy > 2) return "\u00a7cyukarida +" + dy;
    if (dy < -2) return "\u00a74asagida " + dy;
    return "\u00a7fayni seviye";
}
```
