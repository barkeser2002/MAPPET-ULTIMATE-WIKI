# Proje P4: Seviye sistemi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](seviye-sistemi-2.md) · [sonraki](seviye-sistemi-4.md)

## Adım 3: öldürmeden XP

```javascript
// entity_death tetikleyicisine bağlanır: subject ölen, object öldüren
function olum(c)
{
    var olen = c.getSubject(), olduren = c.getObject();

    if (!olen || !olduren || !olduren.isPlayer() || olen.isPlayer()) return;

    var tur = String(olen.getEntityId());
    var xp = olen.isNPC() ? 10 : (XP_TABLO.hasOwnProperty(tur) ? XP_TABLO[tur] : XP_TABLO["*"]);

    xpVer(c, olduren, xp);
}
```

Oyuncu öldürmek XP vermez; iki arkadaşın birbirini öldürerek seviye kasmasını önler. Öldüren yoksa (düşme, ateş) ya da oyuncu değilse fonksiyon ilk satırda çıkar.

## Adım 4: sıralama

```javascript
function tabloOku(c)
{
    try
    {
        var t = JSON.parse(String(c.getServer().getStates().getString("sv_top")) || "[]");

        return Array.isArray(t) ? t : [];
    }
    catch (e) { return []; }
}

function tabloGuncelle(c, ad, seviye)
{
    var tablo = tabloOku(c), bulundu = false;

    for (var i = 0; i < tablo.length; i++)
    {
        if (tablo[i].ad === ad) { tablo[i].seviye = seviye; bulundu = true; }
    }

    if (!bulundu) tablo.push({ ad: ad, seviye: seviye });

    tablo.sort(function (a, b) { return b.seviye - a.seviye; });

    if (tablo.length > 10) tablo.length = 10;

    c.getServer().getStates().setString("sv_top", JSON.stringify(tablo));
}
```
