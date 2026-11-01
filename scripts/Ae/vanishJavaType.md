# Ae.js — vanishJavaType() (satır 402)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function vanishJavaType(name)
{
    try { return Java.type(name); } catch (e) {}
    return null;
}
```
