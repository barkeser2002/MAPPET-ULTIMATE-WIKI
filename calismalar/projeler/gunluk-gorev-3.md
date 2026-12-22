# Proje P8: Günlük görevler

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](gunluk-gorev-2.md) · [sonraki](gunluk-gorev-4.md)

## Adım 2: oyuncunun kaydı

```javascript
function kayitOku(p)
{
    var k = null;

    try { k = JSON.parse(String(p.getStates().getString("gg_kayit")) || "null"); } catch (e) {}

    if (!k || k.gun !== gunNo()) k = { gun: gunNo(), ilerleme: [0, 0, 0], alindi: [false, false, false] };

    return k;
}

function kayitYaz(p, k) { p.getStates().setString("gg_kayit", JSON.stringify(k)); }
```

Gece yarısını bekleyen bir zamanlayıcı yok. Kayıt okunurken gün denetlenir; eski günün kaydı o anda yenisiyle değişir. Sunucu gece kapalı olsa da görevler yenilenir.

## Adım 3: ilerleme

```javascript
function ilerlet(p, tur, kimlik)
{
    var gorevler = gununGorevleri(), k = null;

    for (var i = 0; i < gorevler.length; i++)
    {
        var g = gorevler[i];

        if (g.tur !== tur || g.id !== kimlik) continue;

        k = k || kayitOku(p);

        if (k.ilerleme[i] >= g.adet) continue;

        k.ilerleme[i]++;
        p.sendActionBar("§7" + g.ad + ": §f" + k.ilerleme[i] + "/" + g.adet);

        if (k.ilerleme[i] === g.adet) p.sendTitle("§aGörev bitti!");
    }

    if (k) kayitYaz(p, k);
}

// block_break tetikleyicisi
function kirildi(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && p.getGameMode() === 0) ilerlet(p, "kir", String(c.getValue("block")));
}

// entity_death tetikleyicisi: özne ölen, nesne öldüren
function oldu(c)
{
    var olen = c.getSubject(), olduren = c.getObject();

    if (olen && olduren && olduren.isPlayer()) ilerlet(olduren, "oldur", String(olen.getEntityId()));
}
```

Kayıt yalnızca eşleşen görev varsa okunur (`k = k || kayitOku(p)`). Oyuncu gün boyu binlerce blok kırar; çoğu görevle ilgisizdir ve onlarda ne okuma ne yazma yapılır.
