# athenaarena2.js — wrap() (satır 159)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function wrap(str, n)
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
