# doom.js — ucusArtigi() (satır 1751)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ucus acikken cikan oyuncuda kayitli kalan vanilla ucus iznini geri alir (giriste ve mod acilirken)
function ucusArtigi(c, p)
{
    var s = p.getStates();

    if (Number(s.getNumber("doom_ucus")) !== 1) return;

    s.setNumber("doom_ucus", 0);

    var gm = Number(p.getGameMode());

    if (gm === 1 || gm === 3) return;

    ucusBayrak(p, false);
    p.setFlyingEnabled(false);
    p.resetFlySpeed();
    dusmeKoru(c, p, 100);
}
```
