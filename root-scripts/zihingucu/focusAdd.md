# zihingucu.js — focusAdd() (satır 233)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function focusAdd(p, d)
{
    var f = clamp(focusSync(p) + d, 0, FOCUS_MAX);

    p.getStates().setNumber("mz.focus", f);

    if (shieldOn(p) && f <= 0) shieldBreak(p);

    return f;
}
```
