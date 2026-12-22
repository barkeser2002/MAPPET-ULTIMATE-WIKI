# Örnek: Kombo dövüşü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kombo-dovusu.md) · [sonraki](kombo-dovusu-3.md)

```javascript
function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (ICERIDE || !vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var ad = String(vuran.getName()), kimlik = String(kurban.getUniqueId()), simdi = Date.now();
    var k = KOMBO[ad];

    if (k && simdi - k.zaman < 200) return;     // hızlı tıklama ve savurmanın yan hedefleri kombo saymaz

    if (!k || k.hedef !== kimlik || simdi - k.zaman > AYAR.ara) k = KOMBO[ad] = { hedef: kimlik, adim: 0, zaman: 0 };

    var adim = ADIMLAR[k.adim];

    vuran.sendActionBar(noktalar(k.adim + 1) + " " + adim.ad);
    adim.yap(c, vuran, kurban);

    k.adim = (k.adim + 1) % ADIMLAR.length;
    k.zaman = simdi;
}

function noktalar(dolu)
{
    return "§a" + new Array(dolu + 1).join("●") + "§8" + new Array(ADIMLAR.length - dolu + 1).join("●");
}

function sersemlet(c, p, e)
{
    e.applyPotion(mappet.getPotion("slowness"), 30, 3, false);
    fx(c.getWorld(), "magicCrit", govde(e), 15, 0.3, 0.3);
    ses(c.getWorld(), "entity.player.attack.strong", govde(e), 1, 1.2);
}

function it(c, p, e)
{
    var yon = p.getLook();

    sonra(c, e, function () { e.addMotion(yon.x * 0.9, 0.2, yon.z * 0.9); });
    fx(c.getWorld(), "sweepAttack", govde(e), 2, 0.3, 0);
    ses(c.getWorld(), "entity.player.attack.knockback", govde(e), 1, 0.9);
}

function kaldir(c, p, e)
{
    sonra(c, e, function () { hizVer(e, 0, 0.75, 0); });
    fx(c.getWorld(), "cloud", e.getPosition(), 15, 0.3, 0.05);
    ses(c.getWorld(), "entity.player.attack.sweep", govde(e), 1, 0.7);
}
```
