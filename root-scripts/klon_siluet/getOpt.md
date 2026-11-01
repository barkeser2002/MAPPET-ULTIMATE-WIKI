# klon_siluet.js — getOpt() (satır 514)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function getOpt(st, opt)
{
    var v = st.getNumber(opt.st);
    if (v < opt.min) v = opt.min;
    if (v > opt.max) v = opt.max;

    return round2(v);
}
```
