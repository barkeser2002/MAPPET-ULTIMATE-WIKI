# zihingucu.js — focusSync() (satır 215)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// odak: tembel (lazy) hesaplanir; kalkan acikken azalir, kapaliyken dolar
function focusSync(p)
{
    var st = p.getStates(), now = worldTime(p);
    var f = st.has("mz.focus") ? st.getNumber("mz.focus") : FOCUS_MAX;
    var ft = st.has("mz.ft") ? st.getNumber("mz.ft") : now;
    var dt = Math.max(0, (now - ft) / 20);
    var on = shieldOn(p);

    f = clamp(on ? f - SHIELD_DRAIN * dt : f + FOCUS_REGEN * dt, 0, FOCUS_MAX);

    st.setNumber("mz.focus", f);
    st.setNumber("mz.ft", now);

    if (on && f <= 0) shieldBreak(p);

    return f;
}
```
