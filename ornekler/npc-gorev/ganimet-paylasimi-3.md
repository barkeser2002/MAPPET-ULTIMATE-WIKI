# Örnek: Ganimet paylaşımı

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ganimet-paylasimi-2.md) · [sonraki](ganimet-paylasimi-4.md)

## Kod (devamı)

```javascript
function dagit(c, p, pay, birinci, boss, yer)
{
    p.addXp(Math.round(boss.xp * (0.5 + pay / 2)));

    for (var i = 0; i < GANIMET.length; i++)
    {
        var g = GANIMET[i];

        if (Math.random() >= g.sans + (g.katki ? pay * g.sans : 0)) continue;

        var adet = g.az + Math.floor(Math.random() * (g.cok - g.az + 1));
        var yigin = mappet.createItem(g.esya, adet);

        if (g.nadir) c.send("§d✦ " + p.getName() + " nadir bir şey buldu: §f" + yigin.getDisplayName());

        ver(c, p, yigin, yer);
    }

    if (birinci)
    {
        ver(c, p, mappet.createItem(BIRINCIYE.esya, BIRINCIYE.adet), yer);
        p.send("§eEn çok hasarı sen verdin, fazladan ganimet senin!");
    }
}

// Ölüm ekranındaki oyuncunun envanteri doğunca silinir: onun payı boss'un öldüğü yere düşer
function ver(c, p, yigin, yer)
{
    if (p.getHp() > 0) p.giveItem(yigin, true, true);
    else c.getWorld().dropItemStack(yigin, yer.x, yer.y + 0.5, yer.z);
}

function siralama(katki)
{
    var it = katki.keys().iterator(), liste = [], toplam = 0;

    while (it.hasNext())
    {
        var ad = String(it.next());

        liste.push({ ad: ad, hasar: katki.getDouble(ad), pay: 0 });
        toplam += katki.getDouble(ad);
    }

    for (var i = 0; i < liste.length; i++) liste[i].pay = liste[i].hasar / toplam;

    liste.sort(function (a, b) { return b.hasar - a.hasar; });

    return liste;
}
```

## Ayarlar

- `BOSSLAR`: NPC kimliği, ad ve deneyim. Birden çok boss aynı scripti kullanabilir.
- `GANIMET`: eşya, en az ve en çok adet, şans. `katki: true` şansı hasar payı kadar artırır, `nadir: true` duyurur.
- `EN_AZ_ORAN`, `BIRINCIYE`.
