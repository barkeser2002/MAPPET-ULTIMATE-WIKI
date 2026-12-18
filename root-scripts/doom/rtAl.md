# doom.js — rtAl() (satır 703)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function rtAl(p)
{
    var id = kimlik(p);
    var r = RT[id];

    if (!r)
    {
        r = {
            id: id, ad: isimAl(p), jeton: 0, t: 0, nabiz: 0, hata: 0,
            tech: CFG.techMax, magic: CFG.magicMax, sonT: -999, sonM: -999,
            cd: {},
            hudAcik: false, hudSon: "", hudDeneme: false, cubukT: 0,
            ucus: false, ucusKademe: 0, dusme: 0,
            kalkan: false, kalkanT: 0,
            tk: null,
            blast: null,
            bolt: false, boltT: 0, boltEl: 1,
            isin: false, isinT: 0, kirik: [],
            mermiler: [],
            lanetler: [],
            portalA: null, portalB: null, bagisik: {},
            botlar: [],
            ulti: null,
            sonHedef: null,
            sesler: {},
            secili: 0, panel: false, olu: false
        };

        RT[id] = r;
    }

    return r;
}
```
