# VoidMultitoolPolat.js — kumTick() (satır 417)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kumTick-2.md)

```javascript
// ---------------------------------------------------
//  KONTROL DÖNGÜSÜ
// ---------------------------------------------------
function kumTick(c, ad, kimlik, tarama)
{
    var player = c.getServer().getPlayer(ad);

    if (!player)
    {
        return; // oyuncu çıktı, döngü biter
    }

    var states = player.getStates();

    if (states.getNumber(K_AKTIF) !== 1 || states.getNumber(K_LOOP) !== kimlik)
    {
        return; // kapatıldı ya da yeni bir döngü başladı
    }

    try
    {
        var bx = states.getNumber(K_X);
        var by = states.getNumber(K_Y);
        var bz = states.getNumber(K_Z);
        var kirik = states.getNumber(K_KIRIK) === 1;
        var varMi = blokVarMi(player.getWorld(), bx, by, bz);

        // Blok kirilmadan ONCE de cevreyi tara: komsu hucrelerin 'bos' oldugu bilinsin ki
        // ILK koyulus hemen algilansin (eskiden ilk koyus algilanmayip 2. koyus algilaniyordu)
        if (!kirik)
        {
            yeniKumAra(c, player, tarama, true);
        }

        if (!kirik && !varMi)
        {
            // Kum KIRILDI (mesaj yok) - yeni konulmasını beklemeye başla
            states.setNumber(K_KIRIK, 1);
            debug(player, "kum kırıldı algılandı, yeni konulması bekleniyor");
        }
        else if (kirik && varMi)
        {
            // Kum AYNI YERE geri konuldu
            yeniKonumaIsinla(c, player, bx, by, bz);
        }
        else if (kirik)
        {
            // Kum BAŞKA BİR YERE konulmuş olabilir: diğer oyuncuların baktığı yerleri tara
            var yeni = yeniKumAra(c, player, tarama, false);
```
