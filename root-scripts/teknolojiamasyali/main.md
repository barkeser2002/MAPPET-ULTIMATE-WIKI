# teknolojiamasyali.js — main() (satır 1623)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();

    if (s === null || s === undefined || !s.isPlayer()) return;

    var st = getS(s.getName());

    st.page = "tara";
    ensureLoop(c);
    openPage(c, s, st);
}
```
