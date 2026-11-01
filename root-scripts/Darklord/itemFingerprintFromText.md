# Darklord.js — itemFingerprintFromText() (satır 3620)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](itemFingerprintFromText-2.md)

```javascript
function itemFingerprintFromText(text)
{
    text = trim(String(text || ""));
    if (text.length === 0) return "";

    var s = text.replace(/\s+/g, "").toLowerCase();

    s = s.replace(/,?count:\d+[bsl]?/g, "");
    s = s.replace(/,?slot:\d+[bsl]?/g, "");
    s = s.replace(/,?\"count\":\d+/g, "");
    s = s.replace(/,?\"slot\":\d+/g, "");

    if (s.length < 4 || s === "null" || s === "undefined") return "";
    return s;
}

function isAirItemText(text)
{
    var s = String(text || "").toLowerCase();
    return s.length === 0 || s.indexOf("minecraft:air") >= 0 || s === "air";
}

function getMessage(c)
{
    var keys = ["message", "command", "raw", "text"];
    for (var i = 0; i < keys.length; i++)
    {
        try
        {
            var value = c.getValue(keys[i]);
            if (value !== null && value !== undefined) return String(value);
        }
        catch (e1) {}
    }

    try { return String(c.getMessage()); } catch (e2) {}
    return "";
}

function commandKey(msg)
{
    var s = trim(String(msg || ""));
    s = s.replace(/^!+/, "");
    s = lower(s);
    s = s.replace(/\u0130/g, "i")
        .replace(/\u0131/g, "i")
        .replace(/\u00e7/g, "c")
        .replace(/\u011f/g, "g")
        .replace(/\u00f6/g, "o")
        .replace(/\u015f/g, "s")
        .replace(/\u00fc/g, "u");

    return s.replace(/[^a-z0-9_]/g, "");
}

function commandHead(msg)
{
    var s = trim(String(msg || ""));
    s = s.replace(/^!+/, "");
    var parts = s.split(/\s+/);
    return commandKey(parts.length > 0 ? parts[0] : s);
}

function commandTail(msg)
{
    var s = trim(String(msg || ""));
    s = s.replace(/^!+/, "");
```
