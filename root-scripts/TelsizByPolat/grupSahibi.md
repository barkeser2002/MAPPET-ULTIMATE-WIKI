# TelsizByPolat.js — grupSahibi() (satır 201)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupSahibi(c, gid)
{
    return String(sunucuDurum(c).getString("wp_grup_" + gid + "_sahip"));
}
```
