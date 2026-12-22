# athenaarena.js — sideOf() (satır 654)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function sideOf(B, uid)
{
    if (B.a.uid === uid) return "a";
    if (B.b.uid === uid) return "b";

    return "";
}
```
