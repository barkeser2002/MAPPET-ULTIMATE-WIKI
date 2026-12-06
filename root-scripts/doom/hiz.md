# doom.js — hiz() (satır 1109)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hiz(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && basildi(c)) ozel(c, p, "hiz");
}
```
