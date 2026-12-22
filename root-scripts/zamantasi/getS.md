# zamantasi.js — getS() (satır 73)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function getS(name)
{
    if (!S[name])
    {
        S[name] = {
            opts: { players: true, mobs: true, energy: true, record: true, power: 2 }, allies: {}, energy: MAX_ENERGY,
            page: "akis", targets: [], tlabels: [], sel: null, uiOpen: false,
            rad: 5, dur: 6, rw: 8, snr: 5, lp: 6, lc: 3, scope: 0, perm: false,
            haste: false, aura: false, anchor: null, snap: null, trail: []
        };
    }

    return S[name];
}
```
