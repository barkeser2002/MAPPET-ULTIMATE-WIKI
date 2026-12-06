# doom.js — ucus() (satır 1119)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ucus(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && basildi(c)) ozel(c, p, "ucus");
}
```
