# Örnek: Kapı bekçisi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kapi-bekcisi-2.md) · [sonraki](kapi-bekcisi-4.md)

## Kod (devamı)

```javascript
function esyaSay(p, k)
{
    var env = p.getInventory(), toplam = 0;

    for (var i = 0; i < env.size(); i++)
    {
        if (uyar(env.getStack(i), k)) toplam += env.getStack(i).getCount();
    }

    return toplam;
}

function esyaAl(p, k)
{
    var env = p.getInventory(), kalan = k.adet;

    for (var i = 0; i < env.size() && kalan > 0; i++)
    {
        var yigin = env.getStack(i);

        if (!uyar(yigin, k)) continue;

        var dus = Math.min(kalan, yigin.getCount());

        if (dus === yigin.getCount()) env.removeStack(i);
        else yigin.setCount(yigin.getCount() - dus);

        kalan -= dus;
    }
}

function uzaklik(p, n)
{
    var y = p.getPosition(), dx = y.x - n.x, dy = y.y - n.y, dz = y.z - n.z;

    return dx * dx + dy * dy + dz * dz;
}

function gecir(p, n, soz)
{
    p.send("§a[" + AD + "] §f" + soz);

    if (p.getMount()) p.dismount();                 // binekteyken ışınlanan oyuncu geri çekilir

    p.setPosition(n.x, n.y, n.z);
    p.playStaticSound("minecraft:block.iron_door.open", 1, 1);
}
```

## Ayarlar

- `DISARI`, `ICERI`: kapının iki yanı.
- `KOSULLAR`: `tur` alanı `gorev`, `puan`, `state` ya da `esya`. İstemediğin satırı sil.
- `al: true`: belge geçişte tüketilir.

## Nasıl çalışır, nelere dikkat

- Fraksiyon puanı hiç yazılmamış oyuncuda `factions.<id>` 0 okunur.
- Belge renk koduyla karşılaştırılır; oyuncu örste § yazamadığı için taklidini yapamaz.

## Geliştirme fikirleri

- Gece geçişi yasakla: `world.getTime()` 13000 üstündeyse geri çevir.
- Rüşvet satırı ekle: 5 altın verene belge sorma.
