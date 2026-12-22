# zihingucu.js — stopRead() (satır 1119)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopRead(c, p)
{
    var name = nm(p), L = jget("mz.loop." + name);

    if (!L || !L.read) return false;

    endRead(p, L, "elle bitirildi");
    jset("mz.loop." + name, L);

    return true;
}
```
