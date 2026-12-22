# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](gudumlu-kureler-2.md) · [sonraki](gudumlu-kureler-4.md)

```javascript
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

// Hız yönünü hedefe doğru biraz kaydırır, sonra uzunluğunu yeniden 1 yapar
function yonel(k, h)
{
    var uz = uzaklik(h, k.m) || 1, d = AYAR.donus;
    var x = k.v.x + ((h.x - k.m.x) / uz - k.v.x) * d;
    var y = k.v.y + ((h.y - k.m.y) / uz - k.v.y) * d;
    var z = k.v.z + ((h.z - k.m.z) / uz - k.v.z) * d;
    var boy = Math.sqrt(x * x + y * y + z * z) || 1;

    k.v = { x: x / boy, y: y / boy, z: z / boy };
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `doluMu`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
