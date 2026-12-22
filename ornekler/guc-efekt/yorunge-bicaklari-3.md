# Örnek: Yörünge bıçakları

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](yorunge-bicaklari-2.md) · [sonraki](yorunge-bicaklari-4.md)

```javascript
// Verilen açının 0.5 radyan yakınında bıçak var mı
function bicakVar(aci, adet, tick)
{
    var dilim = Math.PI * 2 / adet;
    var fark = (aci - tick * AYAR.donus) % dilim;

    if (fark < 0) fark += dilim;

    return Math.min(fark, dilim - fark) < 0.5;
}

function firlat(c, p, ad, set)
{
    var simdi = Date.now();

    if (simdi - set.sonAtis < 250) return;

    set.sonAtis = simdi;
    set.kalan--;

    var yon = p.getLook();

    p.swingArm();
    ses(p.getWorld(), "entity.arrow.shoot", goz(p), 1, 1.4);
    p.sendActionBar("§bKalan bıçak: §f" + set.kalan);

    uc(c, ad, ileri(goz(p), yon, 1), { x: yon.x, y: yon.y, z: yon.z }, 0);
}

function uc(c, ad, m, yon, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || tick > 30) return;

    var w = c.getWorld(), son = ileri(m, yon, AYAR.hiz), duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.5, p)[0];

    cizgi(w, RENK, m, son, 0.25);

    if (vurulan)
    {
        vurulan.damageAs(p, AYAR.firlatma);
        fx(w, "magicCrit", govde(vurulan), 20, 0.3, 0.3);
    }

    if (vurulan || duvar)
    {
        ses(w, "block.glass.break", son, 0.8, 1.6);
        return;
    }

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, son, yon, tick + 1); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `tekTik`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `savur`, `doluMu`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
