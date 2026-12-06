# Çalışma O6: Genişleyen şok dalgası

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](genisleyen-halka-2.md) · [sonraki](genisleyen-halka-4.md)

```javascript
function vur(c, S)
{
    var sahip = c.getServer().getPlayer(S.ad);
    var liste = c.getWorld().getEntities(S.x, S.y, S.z, S.r + KALINLIK);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);
        var kimlik = String(e.getUniqueId());

        if (!e.isLivingBase() || S.vurulan[kimlik]) continue;
        if (sahip && e.isSame(sahip)) continue;

        var ep = e.getPosition();
        var dx = ep.x - S.x, dz = ep.z - S.z;
        var uzak = Math.sqrt(dx * dx + dz * dz);

        if (uzak < S.r - KALINLIK) continue;      // halka bu canlıyı geçmiş

        S.vurulan[kimlik] = true;

        if (uzak < 0.01) { dx = 1; dz = 0; uzak = 1; }

        e.addMotion(dx / uzak * ITME, 0.35, dz / uzak * ITME);

        if (sahip) e.damageAs(sahip, HASAR);
        else e.damage(HASAR);
    }
}
```

## Neden böyle

- Dalganın bütün durumu tek bir `S` nesnesinde: merkez, yarıçap, vurulanlar. Kapanış bu nesneyi tick'ten tick'e taşır. Merkez `main` içinde bir kez okunur; oyuncu yürüse de dalga atıldığı yerde kalır.
- Parçacık sayısı yarıçapla artıyor (`r * 8`). Sabit sayı kullanılsaydı halka büyüdükçe seyrelirdi.
- Tarama `r + KALINLIK` yarıçaplı küreyi verir; içteki sınır elle sınanır. İkisinin arası halkanın kalınlığıdır. Adım 0.5, kalınlık 0.6 olduğu için art arda iki halka üst üste biner ve arada kimse kaçmaz.
- `vurulan` haritası sayesinde üst üste binen halkalar aynı canlıya iki kez vurmaz.
