# teknolojiamasyali.js — hackWidth() (satır 1345)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function hackWidth(st)
{
    if (!st.hack) return 1;

    return Math.max(1, Math.round(230 * st.hack.t / st.hack.dur));
}
```
