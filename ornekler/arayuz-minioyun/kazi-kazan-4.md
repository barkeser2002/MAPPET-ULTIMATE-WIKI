# Örnek: Kazı kazan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](kazi-kazan-3.md) · [sonraki](kazi-kazan-5.md)

## Kod (devam)

```javascript
// Sonuç kart alınırken bellidir; kazımak yalnızca gösterir
function yeniKart()
{
    var zar = Math.random() * 100, toplam = 0, odul = -1, i;

    for (i = 0; i < ODUL.length && odul < 0; i++)
    {
        toplam += ODUL[i].sans;

        if (zar < toplam) odul = i;
    }

    // Kazanan işaretten üç, ötekilerden en çok ikişer tane: yanlışlıkla ikinci üçlü çıkmaz
    var kalan = [], kart = odul >= 0 ? [odul, odul, odul] : [];

    for (i = 0; i < ODUL.length; i++) if (i !== odul) kalan.push(i, i);

    kalan.push(-1, -1, -1, -1);              // boş kutular
    karistir(kalan);
    kart = karistir(kart.concat(kalan.slice(0, 9 - kart.length)));

    return { kart: kart, acik: 0, odul: odul, bitti: false, gorunen: [0, 0, 0, 0, 0, 0, 0, 0, 0] };
}

function karistir(d)
{
    for (var i = d.length - 1; i > 0; i--)
    {
        var k = Math.floor(Math.random() * (i + 1)), t = d[i];

        d[i] = d[k];
        d[k] = t;
    }

    return d;
}

function kutu(b, s, i)
{
    var o = ODUL[s.kart[i]];

    if (!s.gorunen[i]) b.label("§7?").background(0x6b7280);
    else b.label(o ? o.renk + o.isaret : "").background(0x20242d);
}
```
