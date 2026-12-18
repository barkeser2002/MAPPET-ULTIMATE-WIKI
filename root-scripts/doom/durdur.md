# doom.js — durdur() (satır 1151)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function durdur(c, p, r)
{
    var ucuyordu = r.ucus;

    herSeyiBirak(p, r, true);
    r.jeton = 0;

    // Havadayken kapandiysa dongu artik korumaz: yere inene kadar dusme hasarini ayri izle
    if (ucuyordu) dusmeKoru(c, p, 100);

    try { p.getStates().setNumber("doom_acik", 0); } catch (err) {}

    tusBypass(p, false);
    morphCikar(p);
    hudKapat(p, r);
    cubukKapat(p, r);
}
```
