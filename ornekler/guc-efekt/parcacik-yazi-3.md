# Örnek: Parçacık yazısı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](parcacik-yazi-2.md) · [sonraki](parcacik-yazi-4.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p) return;

    var metin = sadelestir(String(c.getValue("yazi") || p.getName()));
    var noktalar = diz(metin);

    if (noktalar.length === 0) return;

    // yazı düzlemi: bakışa dik yatay eksen ve dünyanın dikey ekseni
    var yaw = p.getYaw() * Math.PI / 180, g = goz(p);
    var d = {
        x: g.x - Math.sin(yaw) * AYAR.uzak, y: g.y + 0.6, z: g.z + Math.cos(yaw) * AYAR.uzak,
        sagX: -Math.cos(yaw), sagZ: -Math.sin(yaw), boy: metin.length * 6
    };

    ses(p.getWorld(), "entity.experience_orb.pickup", d, 0.6, 0.7);
    ciz(c, noktalar, d, 0);
}

function sadelestir(metin)
{
    var sonuc = "";

    for (var i = 0; i < metin.length && i < AYAR.enCok; i++)
    {
        var h = metin.charAt(i);

        sonuc += TURKCE[h] || h.toUpperCase();
    }

    return sonuc;
}

// Metni nokta listesine çevirir: s sütun, y satır
function diz(metin)
{
    var liste = [];

    for (var i = 0; i < metin.length; i++)
    {
        var harf = HARFLER[metin.charAt(i)];

        if (!harf) continue;                // boşluk ya da bilinmeyen harf: yalnızca yer kaplar

        for (var y = 0; y < 5; y++)
        {
            for (var bit = 0; bit < 5; bit++)
            {
                if (harf[y] & (16 >> bit)) liste.push({ s: i * 6 + bit, y: y });
            }
        }
    }

    return liste;
}
```
