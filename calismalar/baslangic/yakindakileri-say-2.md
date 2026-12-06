# Çalışma B8: Yakındakileri say

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](yakindakileri-say.md) · [sonraki](yakindakileri-say-3.md)

## Çözüm

```javascript
var YARICAP = 16;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();
    var liste = c.getWorld().getEntities(pos.x, pos.y, pos.z, YARICAP);
    var oyuncu = 0, npc = 0, diger = 0;
    var enYakin = null, enYakinKare = YARICAP * YARICAP + 1;

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (!e || e.isSame(p) || !e.isLivingBase()) continue;

        if (e.isNPC()) { npc++; continue; }
        if (!e.isPlayer()) { diger++; continue; }

        oyuncu++;

        var ep = e.getPosition();
        var dx = ep.x - pos.x, dy = ep.y - pos.y, dz = ep.z - pos.z;
        var kare = dx * dx + dy * dy + dz * dz;

        if (kare < enYakinKare) { enYakinKare = kare; enYakin = e; }
    }

    p.send("§7Çevrende §f" + oyuncu + " §7oyuncu, §f" + npc + " §7NPC, §f" + diger + " §7canlı var.");

    if (enYakin) p.send("§7En yakın: §e" + enYakin.getName() + " §7(" + Math.sqrt(enYakinKare).toFixed(1) + " blok)");
    else p.send("§7Yakında başka oyuncu yok.");
}
```

## Neden böyle

- İlk `continue` üç şeyi birden eler: boş kayıt, oyuncunun kendisi ve canlı olmayanlar (eşya, ok, tablo).
- Uzaklıkların karesi karşılaştırılıyor. Karekök pahalıdır ve sıralamayı değiştirmez; yalnızca sonucu yazarken bir kez alınır.
- `enYakinKare` yarıçapın karesinden büyük bir sayıyla başlıyor; böylece ilk oyuncu her zaman "şimdiye kadarki en yakın" olur.
- `isSame` iki varlık nesnesinin aynı varlığı gösterip göstermediğini sorar. `e === p` karşılaştırması güvenilir değildir; aynı oyuncu için iki ayrı nesne gelebilir.
