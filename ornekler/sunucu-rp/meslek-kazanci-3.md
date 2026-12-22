# Örnek: Meslek kazancı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](meslek-kazanci-2.md) · [sonraki](meslek-kazanci-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var id = String(c.getValue("block")), anahtar = yer(c, p), elle = koyulanlar().yer[anahtar] === 1;
    var tablo = KIRMA[String(p.getStates().getString("rp_meslek"))], kural = tablo ? tablo[id] : null;
    var odenir = !!kural && !elle && p.getGameMode() === 0;            // koyulan cevher ödenmez

    if (odenir && kural.meta !== undefined && Number(c.getValue("meta")) !== kural.meta) odenir = false;
    if (!odenir && !elle) return;

    // Kırma sonradan iptal edilmiş olabilir (bölge koruması): bir tick sonra bloğa bak
    var x = Number(c.getValue("x")), y = Number(c.getValue("y")), z = Number(c.getValue("z"));

    c.scheduleScript(1, function (e)
    {
        var b = e.getWorld().getBlock(x, y, z), yeni = b === null ? "" : String(b.getBlockId());

        if (yeni === id) return;                                       // kırılmadı, işareti de kalsın
        if (elle && !izlenirMi(yeni)) isaretSil(anahtar);
        if (odenir) kazandir(p, kural.para);
    });
}

function isaretSil(anahtar)
{
    var k = koyulanlar();

    if (k.yer[anahtar]) { delete k.yer[anahtar]; k.sayi--; }
}

function oldurme(c)
{
    var olen = c.getSubject(), p = c.getObject();

    if (!olen || !p || !p.isPlayer()) return;
    if (String(p.getStates().getString("rp_meslek")) !== "avci") return;

    var para = AV[String(olen.getEntityId())];

    if (para) kazandir(p, para);
}
```
