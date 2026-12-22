# KezarAda.js — getMessage() (satır 705)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMessage(c)
{
    var keys = ["message", "msg", "text", "command"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var v = c.getValue(keys[i]);
            if (v !== null && v !== undefined && String(v).length > 0) return String(v);
        }
        catch (e) {}
    }

    try { if (c.getMessage) return String(c.getMessage()); } catch (e2) {}
    return "";
}
```
