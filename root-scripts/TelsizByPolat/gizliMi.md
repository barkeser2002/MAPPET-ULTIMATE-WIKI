# TelsizByPolat.js — gizliMi() (satır 59)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function gizliMi(c, isim)
{
    return sunucuDurum(c).getNumber("wp_gizli_" + isim) === 1;
}
```
