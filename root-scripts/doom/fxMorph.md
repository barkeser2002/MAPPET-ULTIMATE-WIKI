# doom.js — fxMorph() (satır 1512)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function fxMorph(nbt)
{
    var m = FX.onbellek[nbt];

    if (m) return m;

    // Onbellek sinirsiz buyumesin (donen cemberlerin her acisi ayri bir metin)
    if (FX.boyut > 400) { FX.onbellek = {}; FX.boyut = 0; }

    m = mappet.createMorph(nbt);
    FX.onbellek[nbt] = m;
    FX.boyut++;

    return m;
}
```
