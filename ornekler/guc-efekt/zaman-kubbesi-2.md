# Örnek: Zaman kubbesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](zaman-kubbesi.md) · [sonraki](zaman-kubbesi-3.md)

```javascript
function dongu(c, ad, m, asili, tick)
{
    var w = c.getWorld(), p = c.getServer().getPlayer(ad);

    if (!p || tick >= AYAR.sure * 20)
    {
        birak(w, m, asili);
        return;
    }

    var liste = w.getEntities(m.x, m.y, m.z, AYAR.yaricap);

    for (var i = 0; i < liste.size(); i++)
    {
        var e = liste.get(i);

        if (e.isSame(p) || e.isItem()) continue;

        if (!e.isLivingBase()) dondur(e, asili);
        else if (tick % 10 === 0 && hedefMi(e, p)) agirlastir(e);
    }

    // donmuş nesneler her tick yerinde tutulur, yoksa yerçekimi indirir
    for (var kimlik in asili) hizVer(asili[kimlik].e, 0, 0, 0);

    if (tick % 4 === 0) ciz(w, m, tick);

    c.scheduleScript(0, function (ctx) { dongu(ctx, ad, m, asili, tick + 1); });
}

function agirlastir(e)
{
    // 1 saniye verilir, yarım saniyede bir tazelenir: kubbeden çıkan hemen kurtulur
    e.applyPotion(mappet.getPotion("slowness"), 20, AYAR.yavaslik, false);
    e.applyPotion(mappet.getPotion("mining_fatigue"), 20, 2, false);

    if (!e.isPlayer())
    {
        var h = e.getMotion();

        hizVer(e, h.x * 0.3, h.y * 0.6, h.z * 0.3);
    }
}

function dondur(e, asili)
{
    var kimlik = String(e.getUniqueId());

    if (asili[kimlik]) return;

    var h = e.getMotion();

    if (Math.abs(h.x) + Math.abs(h.y) + Math.abs(h.z) < 0.15) return;      // duran nesne: saplanmış ok, tablo

    asili[kimlik] = { e: e, x: h.x, y: h.y, z: h.z };
    hizVer(e, 0, 0, 0);
}
```
