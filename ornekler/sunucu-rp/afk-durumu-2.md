# Örnek: AFK durumu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](afk-durumu.md) · [sonraki](afk-durumu-3.md)

## Kod (devam)

```javascript
// Yalnız bakış yönü: su akıntısı ya da vagon oyuncuyu taşısa da "hareket" sayılmaz
function bakis(p)
{
    return Math.round(p.getYaw()) + "," + Math.round(p.getPitch());
}

// Frequency 100 = beş saniyede bir
function main(c)
{
    var hepsi = c.getServer().getAllPlayers(), atilacak = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), id = String(p.getUniqueId()), iz = bakis(p), simdi = Date.now();

        // İlk ölçümde kayıt yoktur: süre buradan başlar, oyuncu hemen AFK sayılmaz
        if (mappet.get("afk.iz." + id) !== iz)
        {
            mappet.set("afk.iz." + id, iz);
            mappet.set("afk.an." + id, simdi);
            ayarla(c, p, false);
            continue;
        }

        var dk = (simdi - Number(mappet.get("afk.an." + id))) / 60000;

        if (dk >= SURE_DK) ayarla(c, p, true);
        if (AT_DK > 0 && dk >= AT_DK && p.getStates().getNumber("rp_yetkili") !== 1) atilacak.push(String(p.getName()));
    }

    atilacak.forEach(function (ad) { c.executeCommand("kick " + ad + " Uzun süre hareketsiz kaldın."); });
}

function sohbet(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    mappet.set("afk.an." + p.getUniqueId(), Date.now());

    if (String(c.getValue("message") || "").trim().toLowerCase() === "!afk")
    {
        c.cancel();
        mappet.set("afk.iz." + p.getUniqueId(), bakis(p));       // yazmadan önceki fare hareketi AFK'yı bozmasın
        ayarla(c, p, true);
        return;
    }

    ayarla(c, p, false);
}
```
