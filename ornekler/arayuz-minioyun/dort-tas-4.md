# Örnek: Dört taş

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](dort-tas-3.md) · [sonraki](dort-tas-5.md)

## Kod (devam)

```javascript
// Alfa-beta araması: iki taraf da en iyi hamlesini oynarsa ne olur?
function ara(t, derin, alfa, beta, rakipSirasi)
{
    var deger = degerle(t);

    if (derin === 0 || Math.abs(deger) > 50000) return deger + (deger > 0 ? derin : -derin);

    var enIyi = rakipSirasi ? -1e9 : 1e9, oynandi = false;

    for (var k = 0; k < EN && alfa < beta; k++)
    {
        var i = at(t, SIRA[k], rakipSirasi ? 2 : 1);

        if (i < 0) continue;

        oynandi = true;

        var v = ara(t, derin - 1, alfa, beta, !rakipSirasi);

        t[i] = 0;                            // hamleyi geri al

        if (rakipSirasi) { enIyi = Math.max(enIyi, v); alfa = Math.max(alfa, v); }
        else { enIyi = Math.min(enIyi, v); beta = Math.min(beta, v); }
    }

    return oynandi ? enIyi : 0;
}

function hamleBul(t)
{
    var enIyi = -1e9, sutun = -1;

    for (var k = 0; k < EN; k++)
    {
        var i = at(t, SIRA[k], 2);

        if (i < 0) continue;

        var v = ara(t, DERINLIK - 1, -1e9, 1e9, false);

        t[i] = 0;

        if (v > enIyi) { enIyi = v; sutun = SIRA[k]; }
    }

    return sutun;
}

function rakip(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !ctx.get("tahta") || s.jeton !== jeton) return;

    s.son = at(s.t, hamleBul(s.t), 2);
    s.dusunuyor = false;
    sonucBak(p, ctx, s);
    ctx.sendToPlayer();
}
```
