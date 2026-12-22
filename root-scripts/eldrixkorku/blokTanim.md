# eldrixkorku.js — blokTanim() (satır 1296)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EFEKT: SAHTE BLOKLAR
// ---------------------------------------------------
function blokTanim(ad, ozel)
{
    ozel = kirp(ozel);

    if (ozel !== "")
    {
        var parca = ozel.split(":");
        var meta = 0;

        if (parca.length >= 2 && /^\d+$/.test(parca[parca.length - 1]))
        {
            meta = parseInt(parca[parca.length - 1], 10);
            parca.pop();
        }

        var id = parca.join(":").replace(/[^a-zA-Z0-9_:\.]/g, "");

        if (id.indexOf(":") < 0) id = "minecraft:" + id;

        return [id, meta];
    }

    var t = tabloBul(BLOKLAR, ad);

    return [t[1], t[2]];
}
```
