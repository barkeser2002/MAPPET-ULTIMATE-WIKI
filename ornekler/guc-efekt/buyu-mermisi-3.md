# Örnek: Büyü mermisi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](buyu-mermisi-2.md) · [sonraki](buyu-mermisi-4.md)

```javascript
function uc(c, ad, m, yon, tur, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p) return;

    var w = c.getWorld(), son = ileri(m, yon, tur.hiz);

    // bu tick'te gidilecek yolda önce duvar, sonra canlı aranır
    var duvar = engel(w, m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, m, son, 0.4, p)[0];

    if (vurulan) son = ileri(govde(vurulan), yon, -0.5);     // gövdenin önü: rüzgâr ileri savursun

    cizgi(w, tur.renk, m, son, 0.3);
    fx(w, tur.iz, son, 3, 0.08, 0.01);

    if (vurulan || duvar || tick >= AYAR.omur)
    {
        patla(w, p, son, tur);
        return;
    }

    c.scheduleScript(0, function (ctx) { uc(ctx, ad, son, yon, tur, tick + 1); });
}

function patla(w, p, m, tur)
{
    var liste = canlilar(w, m, tur.yaricap, p);

    fx(w, tur.iz, m, 30, tur.yaricap / 4, 0.08);
    fx(w, "explode", m, 10, tur.yaricap / 4, 0.05);
    ses(w, "entity.generic.explode", m, 0.8, 1.6);

    for (var i = 0; i < 40; i++)
    {
        var a = Math.random() * Math.PI * 2, y = Math.random() * 2 - 1, s = Math.sqrt(1 - y * y);
        var r = tur.yaricap * 0.7;

        toz(w, { x: m.x + Math.cos(a) * s * r, y: m.y + y * r, z: m.z + Math.sin(a) * s * r }, tur.renk);
    }

    for (var j = 0; j < liste.length; j++)
    {
        liste[j].damageAs(p, tur.hasar);
        tur.etki(liste[j], m);
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `savur`, `doluMu`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
