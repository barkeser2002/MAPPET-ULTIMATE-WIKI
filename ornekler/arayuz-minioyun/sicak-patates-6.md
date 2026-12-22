# Örnek: Sıcak patates

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](sicak-patates-5.md) · [sonraki](sicak-patates-7.md)

## Kod (devam)

```javascript
function gecir(c, veren, alan, vurma)
{
    var s = oku();

    if (!s || !veren || !alan || !veren.isPlayer() || !alan.isPlayer()) return;

    var a = String(veren.getName()), b = String(alan.getName());

    if (s.oyuncu.indexOf(a) < 0 || s.oyuncu.indexOf(b) < 0) return;
    if (vurma) c.cancel();                   // oyuncular birbirine hasar vermesin
    if (s.tutan !== a || a === b || Date.now() - s.alis < KORUMA) return;

    ver(c, s, b);
    yaz(s);
}

/* ---- Eleme ve bitiş ---- */

function patlat(c, s, ad)
{
    var o = c.getServer().getPlayer(ad), k = o.getPosition(), w = c.getServer().getWorld(BOYUT);

    w.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 2, 1);
    w.spawnParticles(mappet.getParticleType("hugeexplosion"), true, k.x, k.y + 1, k.z, 2, 0.5, 0.5, 0.5, 0);
    ele(c, s, ad, "§7Patates elinde patladı");
}

function ele(c, s, ad, neden)
{
    var o = c.getServer().getPlayer(ad);

    herkese(c, s, function (x) { x.send("§c" + ad + " §7elendi."); });

    if (!o) return;

    etkiSil(o);
    baslik(o, "§c§lELENDİN", neden, 40);

    if (icerde(o)) o.setPosition(CIKIS[0] + 0.5, CIKIS[1], CIKIS[2] + 0.5);
}

function bitir(c, s, kazanan)
{
    var k = kazanan ? c.getServer().getPlayer(kazanan) : null;

    yaz(null);

    if (k) { etkiSil(k); k.getStates().add("patates_galibiyet", 1); }

    herkese(c, s, function (o)
    {
        baslik(o, kazanan ? "§a§l" + kazanan : "§7Kazanan yok", kazanan ? "§fkazandı!" : "", 60);
        o.sendActionBar("");
        o.playStaticSound("minecraft:entity.player.levelup", 0.8, 1);
    });
}
```
