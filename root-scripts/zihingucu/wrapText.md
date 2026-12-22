# zihingucu.js — wrapText() (satır 1517)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function wrapText(str, n)
{
    var words = String(str).split(" "), lines = [], cur = "";

    for (var i = 0; i < words.length; i++)
    {
        if (cur.length > 0 && (cur + " " + words[i]).length > n) { lines.push(cur); cur = words[i]; }
        else cur = cur.length > 0 ? cur + " " + words[i] : words[i];
    }

    if (cur.length > 0) lines.push(cur);

    return lines;
}
```
