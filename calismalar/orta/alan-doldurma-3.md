# Çalışma O13: İki köşeyle alan doldurma

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](alan-doldurma-2.md) · [sonraki](alan-doldurma-4.md)

```javascript
function doldur(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var k = alan(p), esya = p.getMainItem();

    if (!k) { p.send("§cÖnce iki köşe seç."); return; }
    if (k.hacim > EN_COK) { p.send("§cAlan çok büyük: " + k.hacim + " blok, sınır " + EN_COK); return; }
    if (esya.isEmpty()) { p.send("§cEline doldurulacak bloğu al."); return; }

    var blok = mappet.createBlockState(esya.getItem().getId(), esya.getMeta());

    if (blok.isAir()) { p.send("§cElindeki bir blok değil."); return; }

    mappet.set("alan_geri_" + p.getUniqueId(), yedekle(c.getWorld(), k));
    c.getWorld().fill(blok, k.x1, k.y1, k.z1, k.x2, k.y2, k.z2);
    p.send("§a" + k.hacim + " blok dolduruldu.");
}

function yedekle(dunya, k)
{
    var eski = [];

    for (var x = k.x1; x <= k.x2; x++)
    for (var y = k.y1; y <= k.y2; y++)
    for (var z = k.z1; z <= k.z2; z++) eski.push([dunya.getBlock(x, y, z), x, y, z]);

    return eski;
}

function geri(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var anahtar = "alan_geri_" + p.getUniqueId();
    var eski = mappet.get(anahtar);

    if (!eski) { p.send("§7Geri alınacak bir şey yok."); return; }

    for (var i = 0; i < eski.length; i++) c.getWorld().setBlock(eski[i][0], eski[i][1], eski[i][2], eski[i][3]);

    mappet.set(anahtar, null);
    p.send("§a" + eski.length + " blok geri alındı.");
}
```
