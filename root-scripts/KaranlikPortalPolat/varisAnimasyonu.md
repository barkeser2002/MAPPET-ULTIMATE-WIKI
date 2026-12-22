# KaranlikPortalPolat.js — varisAnimasyonu() (satır 541)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function varisAnimasyonu(c, ad)
{
    var q = c.getServer().getPlayer(ad);

    if (!q) return;

    ucmayiKapat(c, q, ad);

    var pos = q.getPosition();
    var portalY = pos.y + KAFA_UZUNLUK + VARIS_USTU;
    var x = Math.floor(pos.x) + 0.5;
    var z = Math.floor(pos.z) + 0.5;

    // Varış portalı (işlevsiz, sadece görüntü) kafanın üstünde açılır
    portalBaslat(c, q, null, VARIS_PORTAL_SURE, VARIS_USTU);

    // Süzülme kapalıysa ya da portal yerdeyse (VARIS_USTU < 1) animasyon yok
    if (!SUZUL_ACIK || VARIS_USTU < 1) return;

    // Oyuncuyu portalın içine al
    q.setPosition(x, portalY - 1.0, z);

    c.executeCommand("effect " + ad + " minecraft:levitation " + SUZUL_SURE + " " + SUZUL_SEVIYE + " true");
    // Düşme hasarına karşı güvence
    c.executeCommand("effect " + ad + " minecraft:resistance " + (SUZUL_SURE + 3) + " 4 true");

    q.send("§b[Portal] §fPortaldan süzülerek iniyorsun...");

    suzulKontrol(c, ad, 0);
}
```
