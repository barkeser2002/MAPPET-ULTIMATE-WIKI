# Proje P1: Hafıza oyunu

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](hafiza-oyunu-4.md) · [sonraki](hafiza-oyunu-6.md)

## Adım 4: çifti değerlendirme

```javascript
function degerlendir(c, p, ctx, s)
{
    var a = s.acik[0], b = s.acik[1], ad = String(p.getName());

    s.hamle += 1;

    if (s.kart[a] === s.kart[b])
    {
        s.es[a] = 1;
        s.es[b] = 1;
        s.bulunan += 1;
        s.acik = [];
        ctx.get("k" + a).enabled(false);
        ctx.get("k" + b).enabled(false);
        p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);

        if (s.bulunan === 8) bitir(p, s);
    }
    else
    {
        var jeton = s.jeton;

        c.scheduleScript(BEKLE, function (e) { kapat(e, ad, jeton, a, b); });
    }

    ctx.get("bilgi").label(baslik(p, s));
}

function bitir(p, s)
{
    var st = p.getStates(), rekor = st.getNumber("hafiza_rekor");

    if (rekor === 0 || s.hamle < rekor) st.setNumber("hafiza_rekor", s.hamle);

    p.playStaticSound("minecraft:entity.player.levelup", 1, 1);
}
```

Rekor "daha az daha iyi" türündedir; kayıt yokken `getNumber` 0 verdiği için `rekor === 0` ayrıca sınanır. Aksi halde hiçbir skor 0'dan küçük olamaz ve rekor hiç yazılmaz.
