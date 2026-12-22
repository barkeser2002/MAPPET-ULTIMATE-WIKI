# Örnek: Kargo mesleği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kargo-meslegi-2.md) · [sonraki](kargo-meslegi-4.md)

## Kod (devam)

```javascript
// Saniyede bir yön ve kalan süreyi yazar; iş bitince ya da değişince kendiliğinden durur
function yolGoster(c, ad, bitis)
{
    var p = c.getServer().getPlayer(ad), is = p ? isOku(p) : null;

    // Oyuncu oyundan çıktıysa süre bitene kadar dönmesini bekle
    if (!p && Date.now() < bitis) { c.scheduleScript(20, function (e) { yolGoster(e, ad, bitis); }); return; }
    if (!is || is.bitis !== bitis) return;

    var kalan = Math.ceil((bitis - Date.now()) / 1000);

    if (kalan <= 0)
    {
        p.getStates().reset("rp_kargo");
        p.send("§cSüre doldu, paket geri alındı.");
        return;
    }

    p.sendActionBar("§6" + is.ad + " §f" + Math.round(uzaklik(p, is)) + " m " + yon(p, is) + " §7- " + kalan + " sn");
    c.scheduleScript(20, function (e) { yolGoster(e, ad, bitis); });
}

// Oyuncunun baktığı yöne göre hedef nerede: ileri, sağ, geri, sol
function yon(p, a)
{
    var pos = p.getPosition(), aci = Math.atan2(-(a.x - pos.x), a.z - pos.z) * 180 / Math.PI;
    var fark = (((aci - p.getYaw()) % 360) + 360) % 360;

    return ["ileri", "sağda", "geride", "solda"][Math.round(fark / 90) % 4];
}
```
