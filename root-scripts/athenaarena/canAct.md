# athenaarena.js — canAct() (satır 369)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function canAct(B, side, act)
{
    var F = B[side];

    if (act === "pow") return F.en >= 25;
    if (act === "spc") return F.en >= 40 && F.sp === 0;

    return true;
}
```
