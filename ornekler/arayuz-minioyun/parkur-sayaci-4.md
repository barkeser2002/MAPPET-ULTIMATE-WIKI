# Örnek: Parkur sayacı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](parkur-sayaci-3.md) · [sonraki](parkur-sayaci-5.md)

## Kod (devam)

```javascript
function dongu(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), s = oku(ad);

    if (!s || s.jeton !== jeton) return;
    if (!p) { yaz(ad, null); return; }       // oyundan çıktı

    if (p.isFlying()) { yaz(ad, null); p.send("§cUçtuğun için koşu iptal edildi."); return; }

    var k = p.getPosition(), gecen = Date.now() - s.bas, no = s.ara.length;

    if (p.getDimension() !== s.boyut || Math.abs(k.x - s.don[0]) > UZAK || Math.abs(k.z - s.don[2]) > UZAK)
    {
        yaz(ad, null);
        p.sendActionBar("§7Parkurdan ayrıldın");
        return;
    }

    if (k.y < DUSUS_Y)
    {
        s.dusus++;
        yaz(ad, s);
        p.setMotion(0, 0, 0);
        p.setFallDistance(0);                // yoksa yere değince düşme hasarı alır
        p.setPosition(s.don[0], s.don[1], s.don[2]);
        p.playStaticSound("minecraft:entity.endermen.teleport", 0.6, 1);
    }
    else if (no < KONTROL.length && yakin(k, KONTROL[no]))
    {
        s.ara.push(gecen);
        s.don = [KONTROL[no][0] + 0.5, KONTROL[no][1], KONTROL[no][2] + 0.5];
        yaz(ad, s);
        p.send("§eNokta " + (no + 1) + "/" + KONTROL.length + " §f" + sureYaz(gecen) + fark(p, no, gecen));
        p.playStaticSound("minecraft:block.note.pling", 0.8, 1.2 + no * 0.1);
    }
    else if (no === KONTROL.length && yakin(k, BITIS)) { bitir(c, p, ad, s, gecen); return; }

    p.sendActionBar("§f§l" + sureYaz(gecen) + "  §7Nokta " + s.ara.length + "/" + KONTROL.length + "  §7Düşüş " + s.dusus);
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, ad, jeton); });
}
```
