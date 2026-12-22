# KezarAda.js — getName() (satır 867)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function getName(v)
{
    try { if (v && v.getName) return String(v.getName()); } catch (e1) {}
    try { if (v && v.name) return String(v.name); } catch (e2) {}
    return "";
}
```
