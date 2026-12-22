# guctasi.js — wrapText() (satır 957)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function wrapText(s, n)
{
    var words = String(s).split(" ");
    var lines = [];
    var cur = "";

    for (var i = 0; i < words.length; i++)
    {
        if ((cur + " " + words[i]).length > n && cur.length > 0) { lines.push(cur); cur = words[i]; }
        else cur = cur.length > 0 ? cur + " " + words[i] : words[i];
    }

    if (cur.length > 0) lines.push(cur);

    return lines;
}
```
