# klon_siluet.js — optLabel() (satır 443)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function optLabel(st, opt)
{
    return opt.name + " §8" + dots(opt.name) + " §f" + fmt(getOpt(st, opt), opt.dec) + "§7" + opt.suf;
}
```
