# teknolojiamasyali.js — hackDuration() (satır 382)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  HACK (erişim kırma)
// ---------------------------------------------------------------------
function hackDuration(st, kind)
{
    return Math.round(HACK_BASE[kind] * SKILL_FACTOR[st.opts.skill - 1]);
}
```
