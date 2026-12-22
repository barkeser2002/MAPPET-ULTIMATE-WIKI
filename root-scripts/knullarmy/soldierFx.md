# knullarmy.js — soldierFx() (satır 917)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// askerlerin kızıl gözleri ve gölge dumanı
function soldierFx(s)
{
    var yaw = s.getYaw() * 0.017453;
    var fxv = -Math.sin(yaw), fzv = Math.cos(yaw);
    var rx = Math.cos(yaw), rz = Math.sin(yaw);
    var big = s.getMaxHp() >= 50;
    var ey = big ? 1.85 : 1.62;

    fx(s, "largesmoke", (Math.random() - 0.5) * 0.6, 0.3 + Math.random() * 1.4, (Math.random() - 0.5) * 0.6, 0, 0.02, 0, 0.01, 1);

    for (var side = -1; side <= 1; side += 2)
    {
        cfx(s, fxv * 0.26 + rx * 0.12 * side, ey, fzv * 0.26 + rz * 0.12 * side, C_RED);
    }

    if (big && QUALITY >= 2) fx(s, "dragonbreath", (Math.random() - 0.5) * 0.5, 0.5 + Math.random() * 1.5, (Math.random() - 0.5) * 0.5, 0, 0.03, 0, 0.02, 1);
}
```
