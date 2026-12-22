# TelekineziByPolat2.js — renkKaydet() (satır 579)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function renkKaydet(p, yuva, rgb)
{
    p.getStates().setNumber("tk_c" + yuva, rgb & 0xffffff);
}
```
