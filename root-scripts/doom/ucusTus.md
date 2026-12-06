# doom.js — ucusTus() (satır 1743)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ucusTus(p, r)
{
    var w = p.getWorld();
    var q = konum(p);

    if (r.ucus)
    {
        ucusKapat(p, r);
        ses(w, "block.piston.contract", q, 0.6, 1.5);
        bildir(p, "\u00a77Ucus \u00a7ckapandi");

        return;
    }

    if (r.tech < 3)
    {
        bildir(p, "\u00a7cTech yetersiz \u00a77(Ucus)");

        return;
    }

    r.ucus = true;
    r.ucusKademe = 0;
    r.dusme = 0;

    p.setFlyingEnabled(true);
    p.setFlySpeed(CFG.ucusHiz[0]);
    ucusBayrak(p, true);

    // Ucus izni oyuncu verisine kaydolur: ucarken cikarsa giriste geri alinabilsin diye isaret birak
    try { p.getStates().setNumber("doom_ucus", 1); } catch (e0) {}

    try { if (p.isOnGround()) p.addMotion(0, 0.45, 0); } catch (err) {}

    par(w, "cloud", q.x, q.y, q.z, 12, 0.3, 0.05, 0.3, 0.03);
    par(w, "flame", q.x, q.y, q.z, 10, 0.15, 0.05, 0.15, 0.02);
    ses(w, "entity.firework.launch", q, 0.8, 0.7);
    bildir(p, "\u00a77Ucus \u00a7aacildi");
}
```
