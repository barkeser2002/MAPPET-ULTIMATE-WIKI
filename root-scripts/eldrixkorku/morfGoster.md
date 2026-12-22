# eldrixkorku.js — morfGoster() (satır 953)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Morph'u SADECE hedef oyuncuya, dünya koordinatında gösterir
function morfGoster(h, morf, tick, x, y, z, yaw, pitch)
{
    h.getWorld().displayMorph(morf, Math.max(1, Math.round(tick)), x, y, z, yaw, pitch, MENZIL, h);
}
```
