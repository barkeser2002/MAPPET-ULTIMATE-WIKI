# doom.js — izSur() (satır 1645)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Isin ya da mermi yolu: blok, varlik ve portallari hesaba katar.
// delici = true ise varliklarin icinden gecer. neden: "menzil" | "blok" | "varlik"
function izSur(p, r, w, bas, yon, menzil, delici, kalin)
{
    var sonuc = { parcalar: [], vurulan: [], son: bas, blok: null, neden: "menzil", yon: yon };
    var s = bas, d = yon, kalan = menzil;

    for (var tur = 0; tur < 4 && kalan > 0.05; tur++)
    {
        var uzun = kalan, neden = "menzil", blok = null;
        var pg = portalGecis(r, s, d, kalan);

        if (pg) { uzun = pg.t; neden = "portal"; }

        var bt = blokIz(w, s, d, uzun);

        if (bt) { uzun = bt.t; neden = "blok"; blok = bt.blok; }

        var isabet = varlikIz(p, r, w, s, d, uzun, kalin);

        if (isabet.length > 0 && !delici)
        {
            uzun = isabet[0].t;
            neden = "varlik";
            blok = null;
            sonuc.vurulan.push(isabet[0].e);
        }
        else
        {
            for (var i = 0; i < isabet.length; i++) sonuc.vurulan.push(isabet[i].e);
        }

        var bitis = nokta(s.x + d.x * uzun, s.y + d.y * uzun, s.z + d.z * uzun);

        sonuc.parcalar.push([s, bitis]);
        sonuc.son = bitis;
        sonuc.yon = d;
        sonuc.blok = blok;

        if (neden !== "portal")
        {
            sonuc.neden = neden;

            break;
        }

        kalan -= uzun;
        s = pg.cikisNokta;
        d = pg.cikisYon;
        sonuc.son = s;
        sonuc.yon = d;
    }

    return sonuc;
}
```
