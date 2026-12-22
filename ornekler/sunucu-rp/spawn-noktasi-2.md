# Örnek: Spawn noktası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](spawn-noktasi.md) · [sonraki](spawn-noktasi-3.md)

## Kod (devam)

```javascript
function git(c, p)
{
    var ham = String(c.getServer().getStates().getString(ANAHTAR));

    if (!ham) { p.send("§cSpawn ayarlanmamış. Yönetici: §f!spawn ayarla"); return; }

    var n = JSON.parse(ham), ad = String(p.getName()), bas = p.getPosition();

    p.send("§7" + BEKLE_SN + " saniye kıpırdama...");

    c.scheduleScript(BEKLE_SN * 20, function (e)
    {
        var q = e.getServer().getPlayer(ad);          // oyuncu bu arada çıkmış olabilir

        if (!q) return;

        var s = q.getPosition(), dx = s.x - bas.x, dz = s.z - bas.z;

        if (dx * dx + dz * dz > 1) { q.send("§cKıpırdadın, ışınlanma iptal."); return; }

        q.dismount();                                 // binekteyken oyun oyuncuyu bineğe geri çeker

        if (q.getDimension() !== n.boyut) q.setDimension(n.boyut);

        q.setPosition(n.x, n.y, n.z);
        q.setFallDistance(0);
        q.send("§aSpawn noktasına geldin.");
    });
}
```

## Ayarlar

- `BEKLE_SN`: ışınlanmadan önce kaç saniye beklenir.
- `ANAHTAR`: noktanın tutulduğu sunucu state'inin adı.

## Nasıl çalışır

- Bekleme bitince oyuncu adıyla yeniden bulunur. Oyuncu arada çıktıysa `getPlayer` `null` döner ve hiçbir şey olmaz.
- Kıpırdama yalnız bekleme başında ve sonunda karşılaştırılır. Yükseklik farkına bakılmaz, yani zıplamak iptal etmez.
- `dismount` çağrısı gereklidir: at ya da tekne üstündeki oyuncunun yerini oyun her tick bineğe göre yeniden yazar.
- `setDimension` yalnız -1, 0 ve 1 numaralı boyutları kabul eder. `ayarla` bu yüzden özel boyutta nokta kaydetmez.
