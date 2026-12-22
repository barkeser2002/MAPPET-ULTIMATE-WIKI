# KezarAda.js — parseAdaCommand() (satır 674)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function parseAdaCommand(msg)
{
    var text = trimText(String(msg || ""));
    if (!text) return null;

    var first = text.split(/\s+/)[0];
    if (first.charAt(0) !== "/" && first.charAt(0) !== "!") return null;

    var key = normalizeCmd(first.substring(1));
    if (key !== "ada" && key !== "adaiptal" && key !== "adabitir") return null;

    var rest = trimText(text.substring(first.length));
    var args = rest ? rest.split(/\s+/) : [];
    return { cmd: key, args: args, raw: text };
}
```
