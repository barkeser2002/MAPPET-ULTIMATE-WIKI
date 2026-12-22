# evren.js — wrap() (satır 92)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function wrap(text, maxChars, maxLines)
{
    var words = String(text).split(" ");
    var lines = [];
    var cur = "";

    for (var i = 0; i < words.length; i++)
    {
        var w = words[i];

        if (w === "") continue;

        while (w.length > maxChars)
        {
            if (cur !== "") { lines.push(cur); cur = ""; }

            lines.push(w.substring(0, maxChars));
            w = w.substring(maxChars);
        }

        if (cur === "") cur = w;
        else if ((cur + " " + w).length <= maxChars) cur += " " + w;
        else { lines.push(cur); cur = w; }
    }

    if (cur !== "") lines.push(cur);

    if (maxLines && lines.length > maxLines)
    {
        lines = lines.slice(0, maxLines);
        lines[maxLines - 1] = trunc(lines[maxLines - 1] + "...", maxChars);
    }

    return lines;
}
```
