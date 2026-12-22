# VoidMultitoolPolat.js — yeniKumAra() (satır 484)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Takip edilen oyuncu dışındaki herkesin baktığı bloğu ve komşularını inceler.
// Bir hücre bir önceki taramada "kum değildi", şimdi "kum" ise yeni kum konmuştur.
function yeniKumAra(c, player, tarama, sadeceGuncelle)
{
    var sunucuListe = c.getServer().getAllPlayers();
    var bulunan = null;

    for (var i = 0; i < sunucuListe.size() && !bulunan; i++)
    {
        var o = sunucuListe.get(i);

        // Kumu koyan kişi scripti çalıştıran kişinin kendisi de olabilir, o yüzden
        // kimseyi atlamıyoruz (sadece farklı boyutta olanları).
        if (o.getDimension() !== player.getDimension())
        {
            continue;
        }

        var ray = o.rayTraceBlock(TARAMA_MENZIL);

        if (!ray || !ray.isBlock())
        {
            continue;
        }

        var hb = ray.getBlock();
        var hx = Math.floor(hb.x);
        var hy = Math.floor(hb.y);
        var hz = Math.floor(hb.z);
        var dunya = o.getWorld();

        for (var k = 0; k < KOMSULAR.length; k++)
        {
            var x = hx + KOMSULAR[k][0];
            var y = hy + KOMSULAR[k][1];
            var z = hz + KOMSULAR[k][2];
            var anahtar = x + "," + y + "," + z;
            var simdi = blokVarMi(dunya, x, y, z);

            if (tarama.cache[anahtar] === false && simdi && !sadeceGuncelle)
            {
                bulunan = { x: x, y: y, z: z };
                break;
            }

            if (tarama.cache[anahtar] === undefined)
            {
                tarama.adet++;
            }

            tarama.cache[anahtar] = simdi;
        }
    }

    // Hafızayı şişirmemek için
    if (tarama.adet > 3000)
    {
        tarama.cache = {};
        tarama.adet = 0;
    }

    return bulunan;
}
```
