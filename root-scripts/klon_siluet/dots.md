# klon_siluet.js — dots() (satır 448)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function dots(name)
{
    var n = 16 - name.replace(/§./g, "").length;
    var s = "";
    for (var i = 0; i < n; i++) s += ".";
    return s;
}
```
