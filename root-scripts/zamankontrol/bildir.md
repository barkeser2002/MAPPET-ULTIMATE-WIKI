# zamankontrol.js — bildir() (satır 186)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function bildir(p, m)
{
    try { p.send("§b[Zaman] §f" + m); p.sendActionBar("§b" + m); } catch (err) {}
}
```
