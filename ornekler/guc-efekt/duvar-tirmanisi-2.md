# Örnek: Duvara tırmanma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](duvar-tirmanisi.md) · [sonraki](duvar-tirmanisi-3.md)

```javascript
function tirman(p, tick)
{
    var w = p.getWorld(), pos = p.getPosition();
    var yaw = p.getYaw() * Math.PI / 180;
    var fx1 = -Math.sin(yaw), fz1 = Math.cos(yaw);          // yalnızca yatay yön
    var x = pos.x + fx1 * AYAR.uzanma, z = pos.z + fz1 * AYAR.uzanma;

    var ayakta = doluMu(w, x, pos.y + 0.1, z);
    var gogus = doluMu(w, x, pos.y + 1.2, z);

    if (!ayakta && !gogus) return;                          // önünde duvar yok

    var pitch = p.getPitch();                               // yukarı bakış eksidir

    if (ayakta && !gogus)
    {
        if (p.isOnGround() || pitch > 0) return;

        p.setMotion(fx1 * 0.28, 0.36, fz1 * 0.28);          // tepe: kendini yukarı çek
        p.setFallDistance(0);
        return;
    }

    if (p.isSneaking() && !p.isOnGround()) p.setMotion(fx1 * 0.05, 0, fz1 * 0.05);
    else if (pitch < -AYAR.yukariAci) p.setMotion(fx1 * 0.05, AYAR.hiz, fz1 * 0.05);
    else if (pitch > 30 && !p.isOnGround()) p.setMotion(0, -AYAR.kayma, 0);
    else return;

    p.setFallDistance(0);

    if (tick % 8 === 0 && !p.isSneaking())
    {
        var m = { x: pos.x + fx1 * 0.4, y: pos.y + 0.5, z: pos.z + fz1 * 0.4 };

        fx(w, "cloud", m, 2, 0.1, 0);
        ses(w, "block.ladder.step", m, 0.4, 1);
    }
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `tekTik`, `acKapa`, `acikOyuncu`, `doluMu`, `fx`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
