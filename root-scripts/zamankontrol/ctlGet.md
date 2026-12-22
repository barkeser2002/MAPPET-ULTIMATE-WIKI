# zamankontrol.js — ctlGet() (satır 260)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function ctlGet(k, varsayilan)
{
    var v = depo().get("ctl").get(k);

    return (v === null || v === undefined) ? varsayilan : v;
}
```
