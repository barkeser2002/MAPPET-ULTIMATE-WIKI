# doom.js — ucusTus() (satır 3852)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function ucusTus(p, r)
{
    var w = p.getWorld();
    var q = konum(p);

    if (r.ucus)
    {
        ucusKapat(p, r);
        efekt(w, "ucus_kapa", q);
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
    efekt(w, "ucus_ac", q);
    dongu(p, r, "ucus_dongu", 0.55);
    bildir(p, "\u00a77Ucus \u00a7aacildi");
}
```
