# Rehber: Yarıçap taraması: çevredeki varlıklar

[← Hedef bulma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yaricap-taramasi-2.md)

Alan etkili güçlerde bir noktanın çevresindeki varlıklar toplanır. İki kaynak var.

Dünyadan, yarıçapla:

```javascript
function cevredekiCanlilar(world, merkez, yaricap, haric)
{
    var liste = world.getEntities(merkez.x, merkez.y, merkez.z, yaricap);
    var sonuc = [];

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (!e || !e.isLivingBase()) continue;      // eşya, ok, tablo gibi şeyleri at
        if (haric && e.isSame(haric)) continue;     // kullanan hariç

        sonuc.push(e);
    }

    return sonuc;
}
```

Sunucudan, bütün oyuncular üzerinden:

```javascript
function yakinOyuncular(c, p, menzil)
{
    var hepsi = c.getServer().getAllPlayers();
    var pp = p.getPosition();
    var dim = p.getDimension();
    var sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var o = hepsi.get(i);

        if (o.getDimension() !== dim) continue;     // başka boyut

        var op = o.getPosition();
        var dx = op.x - pp.x, dy = op.y - pp.y, dz = op.z - pp.z;

        if (dx * dx + dy * dy + dz * dz <= menzil * menzil) sonuc.push(o);
    }

    return sonuc;
}
```

Hangisi ne zaman:

- `world.getEntities(x, y, z, r)` mobları ve NPC'leri de verir, yalnızca o dünyaya bakar. Yarıçap 50 bloğu geçerse hata vermez, **boş liste** döner. Taranan kutunun alt ve üst köşesi yüklü bir bölgede değilse de sonuç boştur. Daha uzak hedefler için oyuncu listesini kullan.
- `getAllPlayers()` sunucudaki herkesi verir, mesafe ve boyutu kendin süzersin. Sohbet menzili (`YaziStiliByPolat.js`) ve sunucu geneli etkiler için uygundur.
- Kutu biçimli alan için `world.getEntities(x1, y1, z1, x2, y2, z2)` iki köşe alır; bir kenar 100 bloğu geçerse sonuç yine boştur.
