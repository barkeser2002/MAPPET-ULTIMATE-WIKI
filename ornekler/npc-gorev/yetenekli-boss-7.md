# Örnek: Yetenekli arena boss'u

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](yetenekli-boss-6.md) · [sonraki](yetenekli-boss-8.md)

## Kod (devamı)

```javascript
function halka(c, tur, n, r)
{
    var adet = Math.ceil(r * 8);

    for (var i = 0; i < adet; i++)
    {
        var a = Math.PI * 2 * i / adet;

        c.getWorld().spawnParticles(mappet.getParticleType(tur), true, n.x + Math.cos(a) * r, n.y + 0.2, n.z + Math.sin(a) * r, 1, 0, 0, 0, 0);
    }
}

function herkese(ekip, metin)
{
    for (var i = 0; i < ekip.length; i++) ekip[i].send(metin);
}

function uzaklik(a, b)
{
    var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z;

    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
```

## Ayarlar

- `ARENA`: merkez ve yarıçap. Boss dışarı çıkarsa geri döner.
- `ARA_SN`: yetenek aralığı. `OFKE_DK`: öfke süresi. `BOS_SN`: arena boş kalınca sıfırlanma süresi.
- `YETENEKLER`: sıralı fonksiyon listesi; sırayı değiştir ya da kendi yeteneğini ekle.
- `YANDAS`, `KALKAN_ORANI`, `ZAFER`.

## Nasıl çalışır, nelere dikkat

- 1.12.2'de `/bossbar` komutu yoktur; can çubuğu aksiyon çubuğuna (eşya çubuğunun üstündeki yazı) çizilir.
- Savaş bilgisi NPC'nin `getEntityData()` verisindedir ve canıyla birlikte kaydedilir. Arena boş kaldıysa ya da sunucu kapandıysa savaş baştan başlar.
- Yaratıcı ve izleyici modundakiler sayılmaz; denerken hayatta kalma modunda ol.
- Barışçıl zorlukta yetenekler hasar vermez.

## Geliştirme fikirleri

- Yeni yetenek yaz: `function zehir(c, npc, ekip, kat)`, sonra listeye ekle.
- [Boss sunağı](boss-sunagi.md) ile çağır, [ganimet paylaşımı](ganimet-paylasimi.md) ile bitir.
