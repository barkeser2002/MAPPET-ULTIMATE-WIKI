# NPCPolat.js — rahatEmredersiniz() (satır 3508)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Her bot sırayla "EMREDERSİNİZ KOMUTANIM!" der (komutan + ASKER_MESAFE blok içindeki herkes görür)
function rahatEmredersiniz(c, bots)
{
    var player = c.getSubject();

    if (player === null || player === undefined) return;

    var alicilar = yakinOyuncular(c, player, ASKER_MESAFE);

    for (var a = 0; a < alicilar.length; a++)
    {
        for (var i = 0; i < bots.length; i++)
        {
            alicilar[a].send("§f<§aBotV" + (i + 1) + "§f> §eEMREDERSİNİZ KOMUTANIM!");
        }

        alicilar[a].send("§7(" + bots.length + " asker sıraya girdi)");
    }
}
```
