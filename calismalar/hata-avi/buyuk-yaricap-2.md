# Hata avı H23: Büyütünce kimseyi bulmayan tarama

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](buyuk-yaricap.md)

## Düzeltilmiş

```javascript
var YARICAP = 60;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = p.getPosition(), r = YARICAP;
    var liste = c.getWorld().getEntities(s.x - r, s.y - r, s.z - r, s.x + r, s.y + r, s.z + r, true);
    var sayi = 0;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isPlayer() || e.isNPC() || !e.isLivingBase()) continue;
        if (!e.isEntityInRadius(p, r)) continue;              // kutunun köşelerini ele

        e.damageAs(p, 10);
        sayi++;
    }

    p.sendActionBar("§e" + sayi + " hedef.");
}
```

## Ders

- Son argümandaki `true` "sınırı biliyorum, yine de tara" demektir. Bunu bir vuruşta kullan, her tick dönen döngüde kullanma.
- Oyuncu arıyorsan taramaya gerek yok: `c.getServer().getAllPlayers()` listesini gez ve uzaklığa bak. Ucuzdur, sınırı da yoktur.
- Sonuç sayısını yazdırmak, "Bitti" yazdırmaktan iyidir. "0 hedef" görseydin hatayı ilk denemede anlardın.
- Bir sayıyı büyütünce hiçbir şey olmaması, neredeyse her zaman bir sınıra çarpmaktır.
