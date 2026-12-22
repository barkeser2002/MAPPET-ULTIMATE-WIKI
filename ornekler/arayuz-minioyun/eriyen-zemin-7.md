# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](eriyen-zemin-6.md) · [sonraki](eriyen-zemin-8.md)

## Kod (devam)

```javascript
// Oyuncunun dört köşesinin altındaki blokları sıraya koyar: kenarda durmak da kurtarmaz
function erit(w, s, k, uyari)
{
    for (var n = 0; n < KAT.length; n++)
    {
        var fark = k.y - (KAT[n] + 1);

        if (fark < -0.1 || fark > 0.5) continue;             // bu katın üstünde değil ya da zıplıyor

        for (var q = 0; q < 4; q++)
        {
            var x = Math.floor(k.x + (q % 2 === 0 ? -0.3 : 0.3)), z = Math.floor(k.z + (q < 2 ? -0.3 : 0.3));

            if (x < X1 || x > X2 || z < Z1 || z > Z2) continue;

            var b = w.getBlock(x, KAT[n], z);

            if (b.isAir() || b.isSame(uyari)) continue;      // düşmüş ya da zaten sırada

            w.setBlock(uyari, x, KAT[n], z);
            s.sil.push([x, KAT[n], z, s.t + GECIKME]);
        }
    }
}

function ele(o)
{
    if (o.getDimension() === BOYUT)          // başka boyuta geçtiyse yerinden oynatma
    {
        o.setMotion(0, 0, 0);
        o.setFallDistance(0);                // yoksa indiği yerde düşme hasarı alır
        o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);
    }

    baslik(o, "§c§lDÜŞTÜN", "", 30);
    o.playStaticSound("minecraft:block.note.bass", 1, 0.6);
}

function bitir(c, s, kazanan)
{
    yaz(null);
    onar(c, 0);

    if (kazanan) c.getServer().getPlayer(kazanan).getStates().add("eriyen_galibiyet", 1);

    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§e§lBERABERE", (kazanan ? "§fkazandı! §7" : "§7") + Math.round(s.t / 20) + " saniye", 60);
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });
}
```
