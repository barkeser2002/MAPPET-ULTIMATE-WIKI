# RadrasyonPatlamasiPolat.js — etki() (satır 583)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](etki-2.md)

```javascript
function etki(c, w, t, r, cx, cy, cz)
{
    var tur = parcacikTuru();

    // Parçacıklar sadece yıkım bittikten sonra çıkar (patlama sürerken çıkmaz)
    if (String(c.getValue("faz")) === "yik") tur = null;

    // Yeşil parçacıklar KIRILAN YERDEN (çukurun içinden) yükselir
    if (tur !== null)
    {
        var xs = c.getValue("xs");
        var ys = c.getValue("ys");
        var zs = c.getValue("zs");
        var ls = c.getValue("ls");
        var toplamBlok = xs.length;

        for (var i = 0; i < PARCACIK_ALAN && toplamBlok > 0; i++)
        {
            var j = Math.floor(Math.random() * toplamBlok);

            // Mümkünse çukurun zemin kısmını (zeminin altındaki kırık bloklar) seç
            for (var deneme = 0; deneme < 4 && Number(ls[j]) < 0; deneme++)
            {
                j = Math.floor(Math.random() * toplamBlok);
            }

            w.spawnParticles(tur, true, Number(xs[j]) + 0.5, Number(ys[j]) + 1.0, Number(zs[j]) + 0.5, 1, 0.3, 0.4, 0.3, 0.02);
        }
    }

    var sahipAd = String(c.getValue("ad")).toLowerCase();
    var saniyeMi = (t % 20 === 0) && t >= 20;
    var kalan = Math.max(0, SURE_SN - Math.floor(t / 20));

    // Tekrar eden hasar (sadece HASAR_ARALIK_SN > 0 ise; varsayılan 0 = kapalı, hasar patlama anında bir kez verilir)
    var tekrarHasar = HASAR_ARALIK_SN > 0 && t >= HASAR_ARALIK_SN * 20 && (t % (HASAR_ARALIK_SN * 20) === 0);

    var zehir = null;

    try { zehir = mappet.getPotion("poison"); } catch (e1) {}
```
