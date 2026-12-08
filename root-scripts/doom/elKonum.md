# doom.js — elKonum() (satır 342)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Elin dunya konumu. yan: 1 sag el, -1 sol el, 0 orta
function elKonum(p, yan)
{
    var g = gozKonum(p);
    var l = bakis(p);
    var s = sagVek(l);

    return { x: g.x + l.x * 0.6 + s.x * 0.38 * yan, y: g.y + l.y * 0.6 - 0.3, z: g.z + l.z * 0.6 + s.z * 0.38 * yan };
}
```
