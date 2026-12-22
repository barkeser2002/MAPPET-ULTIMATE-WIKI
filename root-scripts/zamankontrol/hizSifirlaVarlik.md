# zamankontrol.js — hizSifirlaVarlik() (satır 1335)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function hizSifirlaVarlik(e)
{
    try
    {
        if (e.isPlayer()) { e.resetWalkSpeed(); e.resetFlySpeed(); }

        if (e.isLivingBase())
        {
            efektAl(e, "slowness");
            efektAl(e, "speed");
            efektAl(e, "mining_fatigue");
            efektAl(e, "haste");
        }
    }
    catch (err) {}
}
```
