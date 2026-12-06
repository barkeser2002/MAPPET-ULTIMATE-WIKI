# Rehber: Döngü kurma: kendini yeniden zamanlama

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dongu-kurma.md)

Adım listesiyle kısa animasyon da aynı kalıptır. `tepme.js` geri tepmeyi bir dizi açı farkıyla oynatır:

```javascript
var ADIMLAR = [-4, -2, 0.9, 0.7, 0.4];

function adim(c, p, i)
{
    if (i >= ADIMLAR.length) return;

    var rot = p.getRotations();   // x: pitch, y: gövde yaw, z: kafa yaw

    p.setRotations(Math.max(-90, Math.min(90, rot.x + ADIMLAR[i])), rot.y, rot.z);

    c.scheduleScript(1, function (ctx) { adim(ctx, p, i + 1); });
}
```

Aynı anda çok sayıda döngü sunucuyu yorar. Her oyuncu için ayrı döngü yerine tek döngüde bütün etkilenenleri gezmek daha hafiftir (`knullarmy.js`, `zamantasi.js` içindeki `ensureLoop`).

Kaynak scriptler: `bifrost.js`, `hologram2.js`, `pentagram.js`, `tepme.js`, `portalyeni.js`
