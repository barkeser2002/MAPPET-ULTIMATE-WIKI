# athenaarena2.js — artUrl() (satır 449)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function artUrl(item, v)
{
    var vw = viewOf(item, v);

    if (vw.img && vw.img.length > 0) return vw.img;
    if (IMG_BASE && IMG_BASE.length > 0 && vw.file) return IMG_BASE + vw.file;

    return "";
}
```
