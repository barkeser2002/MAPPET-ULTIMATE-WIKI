# uzaytasi.js — ctlGet() (satır 198)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ctlGet(k, varsayilan)
{
    var v = depo().get("ctl").get(k);

    return (v === null || v === undefined) ? varsayilan : v;
}
```
