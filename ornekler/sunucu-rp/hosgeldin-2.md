# Örnek: Hoş geldin ve başlangıç paketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](hosgeldin.md) · [sonraki](hosgeldin-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates(), ilk = !st.has("rp_ilk_giris"), ad = String(p.getName());

    if (ilk)
    {
        st.setNumber("rp_ilk_giris", Date.now());

        for (var i = 0; i < PAKET.length; i++) p.giveItem(mappet.createItem(PAKET[i][0], PAKET[i][1]), true, true);
    }

    // Oyuncunun ekranı yüklenirken yazılan başlık görünmeyebilir: iki saniye bekle
    c.scheduleScript(40, function (e)
    {
        var q = e.getServer().getPlayer(ad);

        if (!q) return;

        q.sendTitleDurations(10, 50, 15);
        q.sendSubtitle(ilk ? "§7Başlangıç paketin çantanda" : "§7Tekrar hoş geldin, " + ad);
        q.sendTitle("§6" + SUNUCU_ADI);
        q.send("§7Çevrimiçi oyuncu: §f" + e.getServer().getAllPlayers().size());
    });

    duyur(c, ilk ? "§e" + ad + " §6aramıza ilk kez katıldı!" : "§a+ §7" + ad);
}

function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) duyur(c, "§c- §7" + p.getName());
}

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}
```

## Ayarlar

- `SUNUCU_ADI`: ekranın ortasında büyük harflerle görünen ad.
- `PAKET`: ilk girişte verilen eşyalar. Her satır bir eşya kimliği ve adettir.
