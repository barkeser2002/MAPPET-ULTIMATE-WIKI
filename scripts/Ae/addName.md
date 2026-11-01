# Ae.js — addName() (satır 362)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function addName(list, name)
{
    if (!list) list = [];
    if (!hasName(list, name)) list.push(name);
    return list;
}
```
