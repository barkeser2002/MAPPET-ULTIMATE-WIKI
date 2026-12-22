# sonsuzlukeldiveni.js — mmss() (satır 237)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function mmss(sn)
{
    sn = Math.max(0, Math.floor(sn));

    return ("0" + Math.floor(sn / 60)).slice(-2) + ":" + ("0" + (sn % 60)).slice(-2);
}
```
