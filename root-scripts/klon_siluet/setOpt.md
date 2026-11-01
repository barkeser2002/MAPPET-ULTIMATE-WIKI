# klon_siluet.js — setOpt() (satır 523)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function setOpt(st, id, value)
{
    var opt = findOpt(id);
    if (!opt) return;

    var v = round2(value);
    if (v < opt.min) v = opt.min;
    if (v > opt.max) v = opt.max;

    st.setNumber(opt.st, v);
}
```
