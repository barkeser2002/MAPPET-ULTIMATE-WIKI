# Örnek: Ev listesi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ev-listesi-2.md) · [sonraki](ev-listesi-4.md)

## Kod (devam)

```javascript
function ekle(p, liste, ad)
{
    var pos = p.getPosition(), boyut = p.getDimension();

    if (liste.length >= EN_COK_EV) return "§cEv sınırına ulaştın.";
    if (!/^[A-Za-z0-9çğıöşüÇĞİÖŞÜ ]{2,16}$/.test(ad)) return "§cAd 2-16 harf ya da rakam olmalı.";
    if (liste.some(function (e) { return e.ad.toLowerCase() === ad.toLowerCase(); })) return "§cBu adda bir evin var.";

    liste.push({ ad: ad, x: pos.x, y: pos.y, z: pos.z, boyut: boyut });
    kaydet(p, liste);

    return "§a" + ad + " kaydedildi.";
}

function git(c, p, ev)
{
    var st = p.getStates(), kalan = st.getNumber("rp_ev_an") + ARA_MS - Date.now();

    if (kalan > 0) { p.send("§c" + Math.ceil(kalan / 1000) + " saniye sonra tekrar dene."); return; }
    if (p.getDimension() !== ev.boyut) { p.send("§cBu ev başka bir boyutta."); return; }

    var ad = String(p.getName()), bas = p.getPosition();

    p.send("§7" + BEKLE_SN + " saniye kıpırdama...");

    c.scheduleScript(BEKLE_SN * 20, function (e)
    {
        var q = e.getServer().getPlayer(ad);

        if (!q) return;

        var s = q.getPosition(), dx = s.x - bas.x, dz = s.z - bas.z;

        if (dx * dx + dz * dz > 1 || q.getDimension() !== ev.boyut) { q.send("§cKıpırdadın, iptal."); return; }

        q.getStates().setNumber("rp_ev_an", Date.now());
        q.dismount();                              // binekteyken oyun oyuncuyu bineğe geri çeker
        q.setPosition(ev.x, ev.y, ev.z);
        q.setFallDistance(0);
        q.send("§aHoş geldin: " + ev.ad);
    });
}
```
