# MercanMappetSkyChanger.js — getDataInt() (satır 44)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function getDataInt(data, key, fallback)
{
    return data.has(key) ? data.getInt(key) : fallback;
}
```
