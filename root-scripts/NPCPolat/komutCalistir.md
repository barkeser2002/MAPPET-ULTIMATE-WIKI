# NPCPolat.js — komutCalistir() (satır 974)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](komutCalistir-2.md)

```javascript
// komut: takip / dur / koruma / koruma_kapat / saldir (arg = oyuncu ismi) / asker / rahat
function komutCalistir(c, komut, arg)
{
    var player = c.getSubject();

    // Koruma kapatma bot kontrolü istemez
    if (komut === "koruma_kapat")
    {
        modBaslat(c, "takip", "");
        player.send("§eKoruma modu kapatıldı, botlar arkandan seni takip ediyor.");

        return;
    }

    var bots = getBots(c);

    if (bots.length === 0)
    {
        player.send("§cHiç botun yok! Önce 'botspawn!' ile bot üret.");

        return;
    }

    if (komut === "takip")
    {
        modBaslat(c, "takip", "");
        player.send("§a" + bots.length + " bot arkanda seni takip ediyor. Sana vuranlara saldıracak.");
    }
    else if (komut === "dur")
    {
        modBaslat(c, "dur", "");

        for (var i = 0; i < bots.length; i++)
        {
            yolu_temizle(bots[i]);
        }

        player.send("§e" + bots.length + " bot durdu.");
    }
    else if (komut === "saldir")
    {
        // "saldir! (Ali)" gibi parantezli yazımlar da kabul edilir
        var isim = String(arg || "").replace(/[()\[\]<>@]/g, "").trim();

        if (isim.length === 0)
        {
            player.send("§cSaldırılacak kişinin ismini yaz! (örn: saldir! Ali)");

            return;
        }

        var hedef = oyuncuBul(c, isim);

        if (hedef === null || hedef === undefined)
        {
            player.send("§c'" + isim + "' adlı oyuncu çevrimiçi değil.");

            return;
        }

        if (hedef.isSame(player))
        {
            player.send("§cKendine saldıramazsın :)");

            return;
        }
```
