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

İptal: genel Mappet'te zamanlanmış çağrı geri alınamaz; fonksiyonun başında bir bayrağa bakılır, bkz. [aç/kapa döngüsü](ac-kapa.md). Aralık 2026 Mappet'inde `scheduleScript` bir numara döndürür ve `cancelScheduled` ile iptal edilir ([başvuru](../../yenilikler/script/zamanlama.md)):

```javascript
var no = c.scheduleScript(200, function (ctx) { ctx.getSubject().send("§cSüre doldu"); });

c.cancelScheduled(no);       // iptal edildiyse true
```

Kaynak scriptler: `sylox.js`, `bifrost.js`, `AbyssalGlitchDalga.js`, `nukleerpat.js`, `enerjikalkanibypolat.js`
