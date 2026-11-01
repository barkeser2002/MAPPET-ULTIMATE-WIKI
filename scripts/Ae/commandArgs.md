# Ae.js — commandArgs() (satır 205)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandArgs(raw)
{
    var s = commandText(raw);
    var match = s.match(/^\S+\s+([\s\S]*)$/);
    if (!match) return "";

    return trim(match[1]);
}
```
