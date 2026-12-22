# simbiyort.js — clean() (satır 104)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function clean(txt)
{
    return String(txt).replace(/\\/g, "").replace(/"/g, "'");
}
```
