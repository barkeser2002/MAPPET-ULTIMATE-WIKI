# athenaarena2.js — trUpper() (satır 174)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function trUpper(s)
{
    return String(s).replace(/i/g, "\u0130").replace(/\u0131/g, "I").toUpperCase();
}
```
