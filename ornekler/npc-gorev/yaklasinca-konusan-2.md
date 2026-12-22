# Örnek: Yaklaşınca laf atan NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](yaklasinca-konusan.md) · [sonraki](yaklasinca-konusan-3.md)

## Kod (devamı)

```javascript
function main(c)
{
    var npc = c.getSubject();

    if (!npc || !npc.isNPC()) return;

    var yer = npc.getPosition();
    var yakin = c.getWorld().getEntities(yer.x, yer.y, yer.z, YARICAP);

    for (var i = 0; i < yakin.size(); i++)
    {
        var p = yakin.get(i);

        if (!p.isPlayer() || p.isSneaking()) continue;              // eğilerek geçen fark edilmez

        var anahtar = "laf." + npc.getUniqueId() + "." + p.getName();
        var sonraki = Number(mappet.get(anahtar) || 0);

        if (Date.now() < sonraki) continue;

        mappet.set(anahtar, Date.now() + BEKLEME_SN * 1000);
        p.send("§6[" + AD + "] §f" + rastgele(npc));
        npc.swingArm();

        return;                                                     // her turda tek kişiye
    }
}

// Aynı laf iki kez üst üste gelmez
function rastgele(npc)
{
    var anahtar = "laf_son." + npc.getUniqueId();
    var son = mappet.get(anahtar);
    var i = Math.floor(Math.random() * LAFLAR.length);

    if (LAFLAR.length > 1 && i === Number(son)) i = (i + 1) % LAFLAR.length;

    mappet.set(anahtar, i);

    return LAFLAR[i];
}
```

## Ayarlar

- `YARICAP`: duyulma uzaklığı.
- `BEKLEME_SN`: aynı oyuncuya yeniden seslenmeden önce geçecek süre.
- `LAFLAR`: rastgele seçilen cümleler.

## Nasıl çalışır, nelere dikkat

- Tik tetikleyicisinde Sıklık 20 yazmazsan arama saniyede 20 kez yapılır. Kalabalık şehirlerde bu fark hissedilir.
- Bekleme süreleri `mappet.set` ile bellekte tutulur, sunucu kapanınca silinir. Burada kalıcı olmasına gerek yok.
