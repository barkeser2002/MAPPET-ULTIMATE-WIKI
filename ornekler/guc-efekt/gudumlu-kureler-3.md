# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](gudumlu-kureler-2.md) · [sonraki](gudumlu-kureler-4.md)

```javascript
// Kalkan küreye hedef: bakış yönündeki canlılar yakından uzağa dizilir, i. küre i. canlıyı alır
function hedefVer(w, p, k, i)
{
    var g = goz(p), yon = p.getLook();
    var aday = canlilar(w, g, AYAR.menzil, p).filter(function (e)
    {
        var m = govde(e), uz = uzaklik(m, g) || 1;

        // iç çarpım 0.6'dan büyükse canlı yaklaşık 53 derecelik koninin içindedir
        return ((m.x - g.x) * yon.x + (m.y - g.y) * yon.y + (m.z - g.z) * yon.z) / uz > 0.6;
    });

    aday.sort(function (a, b) { return uzaklik(govde(a), g) - uzaklik(govde(b), g); });

    if (aday.length > 0) k.hedef = aday[i % aday.length];

    k.v = { x: yon.x, y: yon.y, z: yon.z };
    ses(w, "entity.illusion_illager.cast_spell", g, 1, 1.4);
}

function ucur(w, p, k)
{
    if (k.hedef && k.hedef.getHp() > 0) yonel(k, govde(k.hedef));

    var son = ileri(k.m, k.v, AYAR.hiz), duvar = engel(w, k.m, son);

    if (duvar) son = duvar;

    var vurulan = yoldakiler(w, k.m, son, 0.4, p)[0];

    cizgi(w, RENK, k.m, son, 0.3);
    fx(w, "endRod", son, 1, 0.02, 0.01);

    if (vurulan || duvar)
    {
        k.bitti = true;
        fx(w, "witchMagic", son, 20, 0.3, 0.2);
        ses(w, "entity.firework.twinkle", son, 1, 1.2);

        if (vurulan) vurulan.damageAs(p, AYAR.hasar);
    }

    k.m = son;
}
```
