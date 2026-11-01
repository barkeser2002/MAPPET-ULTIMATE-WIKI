# Ae.js — commandText() (satır 184)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandText(raw)
{
    var s = trim(raw);

    while (s.charAt(0) === "/" || s.charAt(0) === "!")
    {
        s = trim(s.substring(1));
    }

    return trim(s);
}
```
