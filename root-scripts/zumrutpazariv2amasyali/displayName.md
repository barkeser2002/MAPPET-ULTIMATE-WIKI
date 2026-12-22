# zumrutpazariv2amasyali.js — displayName() (satır 122)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function displayName(s)
{
    var n = String(s.getDisplayName());

    return n.length === 0 ? String(s.getItem().getId()) : n;
}
```
