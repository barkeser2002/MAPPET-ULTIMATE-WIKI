# Örnek: Alev kılıcı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](alev-kilici.md) · [sonraki](alev-kilici-3.md)

```javascript
function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();     // vuruşta roller terstir

    if (ICERIDE || !vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var ad = String(vuran.getName()), simdi = Date.now();
    var kayit = SAYAC[ad];

    if (!kayit || simdi - kayit.zaman > AYAR.pencere * 1000) kayit = SAYAC[ad] = { sayi: 0, zaman: 0 };

    kurban.setBurning(AYAR.yakma);
    fx(c.getWorld(), "flame", govde(kurban), 12, 0.3, 0.04);

    if (simdi - kayit.zaman < AYAR.ara) return;     // aynı savurmanın yan hedefleri yanar ama sayılmaz

    kayit.sayi++;
    kayit.zaman = simdi;

    if (kayit.sayi < AYAR.patlamaVurus)
    {
        vuran.sendActionBar("§6Alev: §e" + kayit.sayi + "/" + AYAR.patlamaVurus);
        return;
    }

    kayit.sayi = 0;
    vuran.sendActionBar("§c§lALEV PATLAMASI");
    patlat(c.getWorld(), vuran, kurban);
}

function patlat(w, vuran, kurban)
{
    var m = govde(kurban);
    var liste = canlilar(w, m, AYAR.yaricap, vuran);

    fx(w, "lava", m, 15, 0.6, 0);
    fx(w, "largeexplode", m, 3, 0.8, 0);
    halka(w, "flame", m, AYAR.yaricap, 36, 0);
    ses(w, "entity.generic.explode", m, 1, 1.3);

    ICERIDE = true;

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i].isSame(kurban)) continue;      // asıl vuruşun hasarını zaten aldı

        liste[i].damageAs(vuran, AYAR.hasar);
        liste[i].setBurning(AYAR.yakma);
        savur(liste[i], m, 0.5, 0.35);
    }

    ICERIDE = false;
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `govde`, `hedefMi`, `canlilar`, `savur`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
