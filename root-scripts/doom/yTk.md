# doom.js — yTk() (satır 2399)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function yTk(c, p, r, y, asagi)
{
    if (!asagi) return;

    var w = p.getWorld();

    if (r.tk)
    {
        tkBirak(p, r, w, shiftBasili(p));
        bekle(r, y);

        return;
    }

    if (!hazir(p, r, y)) return;

    var liste = tkTopla(p, r, w);

    if (liste.length === 0)
    {
        bildir(p, "\u00a77Tutulacak bir sey yok");

        return;
    }

    var slot = 4, top = 0;

    try { slot = Number(p.getHotbarIndex()); } catch (err) {}

    for (var i = 0; i < liste.length; i++) top += liste[i].u;

    harca(r, y.tur, y.bedel);
    r.tk = { liste: liste, mesafe: sinirla(top / liste.length, 3, CFG.tkMenzil), slot: slot };

    ses(w, "entity.illusion_illager.cast_spell", elKonum(p, 0), 0.9, 1.2);
    bildir(p, "\u00a7a" + liste.length + " \u00a77varlik tutuldu \u00a78| \u00a77Tekerlek: mesafe");
}
```
