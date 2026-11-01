# DeicideFreeze.js — main() (satır 1)

[← DeicideFreeze.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var s = c.getSubject();
    var sp = s.getPosition();
    s.lockPosition(sp.x, sp.y, sp.z)
}
```
