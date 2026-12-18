# doom.js — pozUygula() (satır 2049)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Pozu uygular; Doom morph'u giyili degilse hicbir sey yapmaz
function pozUygula(p, r, pozAd, gecis, egri)
{
    if (!CFG.morphAnim || !CFG.morphGiy || !DOOM_MORPH) return false;

    try
    {
        if (sayi(p.getStates().getNumber("doom_morph"), 0) !== 1) return false;

        var nbt = pozNbt(pozAd, gecis, egri);

        if (!nbt) return false;

        var m = mappet.createMorph(nbt);

        if (!m) return false;

        p.setMorph(m);
        r.pozAd = pozAd;

        return true;
    }
    catch (err) { hataYaz("pozUygula", err); return false; }
}
```
