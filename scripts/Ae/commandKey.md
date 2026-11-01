# Ae.js — commandKey() (satır 171)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandKey(raw)
{
    var s = normalize(raw);

    while (s.charAt(0) === "/" || s.charAt(0) === "!")
    {
        s = trim(s.substring(1));
    }

    s = s.replace(/[!?.]+$/g, "");
    return trim(s);
}
```
