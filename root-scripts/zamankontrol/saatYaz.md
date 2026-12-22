# zamankontrol.js — saatYaz() (satır 179)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function saatYaz(ms)
{
    var s = Math.max(0, Math.ceil(ms / 1000));

    return s >= 60 ? Math.floor(s / 60) + " dk " + (s % 60) + " sn" : s + " sn";
}
```
