# Ae.js — readMessage() (satır 263)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function readMessage(c)
{
    var keys = ["message", "command", "raw", "text"];

    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var value = c.getValue(keys[i]);
            if (value !== null && value !== undefined && String(value).length > 0) return String(value);
        }
        catch (e) {}
    }

    try
    {
        var event = c.getValue("event");
        if (event && event.getMessage)
        {
            var msg = event.getMessage();
            if (msg !== null && msg !== undefined && String(msg).length > 0) return String(msg);
        }
    }
    catch (e2) {}

    return "";
}
```
