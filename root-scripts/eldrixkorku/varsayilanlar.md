# eldrixkorku.js — varsayilanlar() (satır 638)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir sekmenin varsayılan parametre nesnesi
function varsayilanlar(tab)
{
    var sp = SPEC[tab];
    var d = {};

    if (sp.liste) d[sp.liste.k] = sp.liste.v;

    if (sp.yazilar)
    {
        for (var i = 0; i < sp.yazilar.length; i++) d[sp.yazilar[i].k] = sp.yazilar[i].v;
    }

    for (var j = 0; j < sp.kont.length; j++) d[sp.kont[j].k] = sp.kont[j].v;

    if (tab === "gosteri")
    {
        d.kayit_ad = "";
        d.ksec = 0;
    }

    if (tab === "golge") d.picker = "";

    if (tab === "skin")
    {
        d.skin_ad = "";
        d.skin_deger = "";
        d.show_skin = "";
        d.show_dost = "";
    }

    return d;
}
```
