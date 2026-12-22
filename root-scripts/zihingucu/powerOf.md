# zihingucu.js — powerOf() (satır 197)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function powerOf(p)
{
    var n = nm(p);

    if (POWER[n] !== undefined) return clamp(POWER[n], 1, 5);

    var st = p.getStates();

    return st.has("mz.power") ? clamp(st.getNumber("mz.power"), 1, 5) : DEFAULT_POWER;
}
```
