# Örnek: Hediye ve yakınlık

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](hediye-ve-yakinlik-3.md) · [sonraki](hediye-ve-yakinlik-5.md)

## Kod (devamı)

```javascript
function seviyeAtladi(p, st, on, once, simdi)
{
    p.sendActionBar(kalpler(simdi));

    for (var k = once + 1; k <= simdi; k++)
    {
        p.playStaticSound("minecraft:entity.player.levelup", 0.6, 1.5);

        if (!ODULLER[k] || st.getNumber(on + ".odul" + k) === 1) continue;

        st.setNumber(on + ".odul" + k, 1);              // puan düşüp yeniden artarsa ikinci kez verilmez
        p.giveItem(mappet.createItem(ODULLER[k].esya, ODULLER[k].adet), true, true);
        soyle(p, ODULLER[k].not);
    }
}

function kalpSayisi(puan)
{
    return Math.min(EN_COK_KALP, Math.floor(puan / KALP_PUANI));
}

function kalpler(dolu)
{
    var s = "§c";

    for (var i = 0; i < EN_COK_KALP; i++) s += (i === dolu ? "§8" : "") + "❤";

    return AD + " " + s;
}

function efekt(c, npc, sevdi)
{
    var y = npc.getPosition();
    var tur = mappet.getParticleType(sevdi ? "heart" : "angryVillager");

    c.getWorld().spawnParticles(tur, false, y.x, y.y + 1.8, y.z, 5, 0.4, 0.3, 0.4, 0);
}

function soyle(p, metin)
{
    p.send("§d[" + AD + "] §f" + metin);
}
```

## Ayarlar

- `HEDIYELER`: eşya kimliği, puan ve söz. Listede olmayanlar `DIGER` puanını alır.
- `GUNLUK_SINIR`, `KALP_PUANI`, `EN_COK_KALP`.
- `SOZLER`: kalp sayısına göre boş elle söylenen söz.
- `ODULLER`: hangi kalpte ne verileceği.

## Nasıl çalışır, nelere dikkat

- Listede olmayan kılıç, zırh gibi tekli eşyalar reddedilir; oyuncu yanlışlıkla silahını vermesin.
- Puan düşüp yeniden yükselse de aynı kalbin ödülü ikinci kez verilmez.
- Gün UTC'ye göre değişir. Türkiye saati için `Date.now() + 3 * 3600000` kullan.
