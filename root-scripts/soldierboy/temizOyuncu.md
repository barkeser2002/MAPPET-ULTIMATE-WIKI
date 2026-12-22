# soldierboy.js — temizOyuncu() (satır 1238)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  OTURUM
// ---------------------------------------------------------------------
function temizOyuncu(c, p)
{
    kuyrukYaz(p, []);
    p.getStates().setNumber("sb_sarj", 0);
    p.getStates().setNumber("sb_hb", 0);
    efektAl(p, "slowness");
    efektAl(p, "resistance");
}
```
