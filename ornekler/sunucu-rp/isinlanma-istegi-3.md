# Örnek: Işınlanma isteği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](isinlanma-istegi-2.md) · [sonraki](isinlanma-istegi-4.md)

## Kod (devam)

```javascript
function cevap(c, p, kabul)
{
    var i = istekOku(p);

    mappet.set("istek." + p.getUniqueId(), "");        // bir istek bir kez cevaplanır

    if (!i) { p.send("§7Bekleyen istek yok."); return; }

    var isteyen = c.getServer().getEntity(i.kimden);

    if (!isteyen) { p.send("§cİsteyen oyundan çıkmış."); return; }
    if (!kabul) { isteyen.send("§c" + p.getName() + " isteğini reddetti."); p.send("§7Reddettin."); return; }

    var giden = i.cagir ? p : isteyen, varis = i.cagir ? isteyen : p, pos = varis.getPosition(), boyut = varis.getDimension();

    // setDimension yalnız -1, 0 ve 1 kabul eder
    if (giden.getDimension() !== boyut && Math.abs(boyut) > 1) { p.send("§cÖzel boyuta ışınlanılamaz."); isteyen.send("§cÖzel boyuta ışınlanılamaz."); return; }

    giden.dismount();                                  // binekteyken oyun oyuncuyu bineğe geri çeker

    if (giden.getDimension() !== boyut) giden.setDimension(boyut);

    giden.setPosition(pos.x, pos.y, pos.z);
    giden.setFallDistance(0);
    giden.send("§a" + varis.getName() + " yanındasın.");
    varis.send("§a" + giden.getName() + " yanına geldi.");
}
```

## Ayarlar

- `SURE_MS`: isteğin geçerli kaldığı süre (milisaniye).
- `ARA_MS`: aynı oyuncunun iki isteği arasındaki bekleme.
