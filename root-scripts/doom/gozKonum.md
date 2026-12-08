# doom.js — gozKonum() (satır 302)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function gozKonum(p)
{
    var q = konum(p);
    var h = 1.62;

    try { h = Number(p.getEyeHeight()); } catch (err) {}

    q.y += h;

    return q;
}
```
