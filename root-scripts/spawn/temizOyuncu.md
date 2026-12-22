# spawn.js — temizOyuncu() (satır 1008)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  OTURUM
// ---------------------------------------------------------------------
function temizOyuncu(c, p)
{
    kuyrukYaz(p, []);
    efektAl(p, "slowness");
    p.getStates().setNumber("hs_on", 0);
    p.getStates().setNumber("hs_hb", 0);
}
```
