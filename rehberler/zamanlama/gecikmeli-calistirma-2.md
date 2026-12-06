# Rehber: Gecikmeli çalıştırma: scheduleScript

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gecikmeli-calistirma.md)

```javascript
var ad = String(p.getName());

c.scheduleScript(600, function (ctx)
{
    var o = ctx.getServer().getPlayer(ad);

    if (o) o.send("§a30 saniye doldu.");
});
```

Zamanlanmış çağrı iptal edilemez. İptal gerekiyorsa fonksiyonun başında bir bayrağa bak, bkz. [aç/kapa döngüsü](ac-kapa.md).

Kaynak scriptler: `sylox.js`, `bifrost.js`, `AbyssalGlitchDalga.js`, `nukleerpat.js`, `enerjikalkanibypolat.js`
