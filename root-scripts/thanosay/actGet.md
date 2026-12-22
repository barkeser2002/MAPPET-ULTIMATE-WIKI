# thanosay.js — actGet() (satır 146)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ay kaydi
function actGet()
{
    var a = mappet.get(NS + "act");

    return (a === null || String(a).length === 0) ? [] : JSON.parse(String(a));
}
```
