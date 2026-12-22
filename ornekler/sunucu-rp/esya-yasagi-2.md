# Örnek: Eşya yasağı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](esya-yasagi.md) · [sonraki](esya-yasagi-3.md)

## Kod (devam)

```javascript
function sebep(e)
{
    var id = String(e.getItem().getId());

    if (YASAK.hasOwnProperty(id)) return YASAK[id];

    return e.hasData() && asiriBuyu(e) ? "Aşırı büyü" : null;
}

function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i);

        if (p.getStates().getNumber("rp_yetkili") === 1 || p.getGameMode() === 1) continue;

        var alinan = tara(p.getInventory());

        if (alinan.length) bildir(hepsi, p, alinan.join(", "));
    }
}

// Yasak yuvaları boşaltır, alınanların listesini döndürür (zırh ve ikinci el de envanterin yuvalarıdır)
function tara(inv)
{
    var alinan = [];

    for (var j = 0; j < inv.size(); j++)
    {
        var e = inv.getStack(j), s = e.isEmpty() ? null : sebep(e);

        if (!s) continue;

        alinan.push(e.getCount() + "x " + e.getItem().getId() + " (" + s + ")");
        inv.removeStack(j);
    }

    return alinan;
}

function bildir(hepsi, p, yazi)
{
    p.send("§cYasak eşya alındı: §f" + yazi);
    mappet.getLogger().warning("esya-yasagi: " + p.getName() + ": " + yazi);

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (hepsi.get(i).getStates().getNumber("rp_yetkili") === 1) hepsi.get(i).send("§c[Yasak eşya] §f" + p.getName() + ": " + yazi);
    }
}
```

## Ayarlar

- `YASAK`: eşya kimliği ve oyuncuya gösterilecek neden. Kimliği `minecraft:` ya da mod önekiyle birlikte yaz.
- `EN_YUKSEK_BUYU`: izin verilen en yüksek büyü seviyesi. Sunucunda 10'dan güçlü özel eşyalar varsa yükselt.
