# Darklord.js — dbJavaType() (satır 3096)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function dbJavaType(name)
{
    try { return Java.type(name); } catch (e) {}
    return null;
}
```
