# Çalışma O11: Ağırlıklı ödül çekilişi

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](agirlikli-odul.md) · [sonraki](agirlikli-odul-3.md)

## Çözüm

```javascript
var ODULLER = [
    { ad: "Ekmek", id: "minecraft:bread", adet: 8, agirlik: 60 },
    { ad: "Demir", id: "minecraft:iron_ingot", adet: 4, agirlik: 30 },
    { ad: "Altın", id: "minecraft:gold_ingot", adet: 4, agirlik: 12 },
    { ad: "Elmas", id: "minecraft:diamond", adet: 1, agirlik: 3, nadir: true }
];

var GARANTI = 30;

function sec(liste)
{
    var toplam = 0, i;

    for (i = 0; i < liste.length; i++) toplam += liste[i].agirlik;

    var n = Math.random() * toplam;

    for (i = 0; i < liste.length; i++)
    {
        n -= liste[i].agirlik;

        if (n < 0) return liste[i];
    }

    return liste[liste.length - 1];
}

function nadirBul(liste)
{
    for (var i = 0; i < liste.length; i++) if (liste[i].nadir) return liste[i];

    return null;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();
    var bos = st.add("cekilis_bos", 1);
    var odul = bos >= GARANTI ? nadirBul(ODULLER) : sec(ODULLER);

    if (odul.nadir) st.setNumber("cekilis_bos", 0);

    p.giveItem(mappet.createItem(odul.id, odul.adet));
    p.send((odul.nadir ? "§b§l" : "§a") + odul.ad + " x" + odul.adet);
}

function sina(c)
{
    var sayac = {}, i, ad;

    for (i = 0; i < 1000; i++)
    {
        ad = sec(ODULLER).ad;
        sayac[ad] = (sayac[ad] || 0) + 1;
    }

    for (ad in sayac) c.getSubject().send("§7" + ad + ": §f" + sayac[ad]);
}
```
