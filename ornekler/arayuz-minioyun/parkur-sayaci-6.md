# Örnek: Parkur sayacı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](parkur-sayaci-5.md)

## Kod (devam)

```javascript
function siralama(c)
{
    var t = tablo(c), s = [], p = c.getSubject();

    for (var ad in t) s.push([ad, t[ad]]);

    s.sort(function (a, b) { return a[1] - b[1]; });
    p.send("§e§lParkur sıralaması");

    for (var i = 0; i < Math.min(10, s.length); i++) p.send("§7" + (i + 1) + ". §f" + s[i][0] + "  §a" + sureYaz(s[i][1]));
}

function yerYaz(c)
{
    var k = c.getSubject().getPosition();

    c.getSubject().send("§7Bu nokta: §f[" + Math.floor(k.x) + ", " + Math.floor(k.y) + ", " + Math.floor(k.z) + "]");
}
```

## Geliştirme fikirleri

- Birden çok parkur: ayarları tabloya taşıyıp parkur adıyla seçmek.
- İlk üçe ödül.

## İlgili sayfalar

- [Kronometre](kronometre.md)
- [Rehber: rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
- [Rehber: ışınlanma](../../rehberler/hareket/isinlanma.md)
- [Örnek: bölge karşılama yazısı](../sunucu-rp/bolge-karsilama.md)
