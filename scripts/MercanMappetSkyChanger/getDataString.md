# MercanMappetSkyChanger.js — getDataString() (satır 49)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function getDataString(data, key, fallback)
{
    return data.has(key) ? data.getString(key) : fallback;
}
```
