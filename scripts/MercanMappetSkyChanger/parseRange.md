# MercanMappetSkyChanger.js — parseRange() (satır 25)

[← MercanMappetSkyChanger.js](index.md) · [← Master](../../wiki.md)

```javascript
function parseRange(value)
{
    value = String(value == null ? "" : value).trim();

    if (value === "" || value === "-1" || value.toLowerCase() === "all" || value.toLowerCase() === "herkes")
    {
        return -1;
    }

    var parsed = Math.floor(Number(value));

    if (isNaN(parsed))
    {
        return -1;
    }

    return Math.max(1, parsed);
}
```
