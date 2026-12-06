# Hata avı H11: Haritanın yarısında çalışan zemin denetimi

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](negatif-koordinat.md)

## Düzeltilmiş

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var pos = p.getPosition();
    var bx = Math.floor(pos.x), by = Math.floor(pos.y - 0.01), bz = Math.floor(pos.z);
    var alt = c.getWorld().getBlock(bx, by, bz);

    if (alt.getBlockId() === "minecraft:grass") p.addMotion(0, 0.9, 0);
    else p.sendActionBar("§7Çimde değilsin: " + alt.getBlockId());
}
```

## Ders

- Konumdan blok koordinatına geçerken her eksende `Math.floor` kullan. `Math.round` ve `parseInt` de yanlış sonuç verir.
- "Ayağın altı" için `y - 1` yerine `y - 0.01` alıp aşağı yuvarlamak yarım blokta (basamak, kar) durduğunda da doğru bloğu verir.
- Bloğun ortasına bir şey koyarken tersini yap: blok numarasına `0.5` ekle (`bx + 0.5`).
- Kendi yaşadığın bölgede sınamak bu hatayı saklar. Koordinatla çalışan her scripti dört çeyrekte dene: `/tp 100 70 100`, `/tp -100 70 100`, `/tp 100 70 -100`, `/tp -100 70 -100`.
