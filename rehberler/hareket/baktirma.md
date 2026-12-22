# Rehber: Baktırma: bakışı çevirme ve kilitleme

[← Hareket ve konum](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](baktirma-2.md)

Tek seferlik çevirme `setRotations(pitch, yaw, kafaYaw)` ile yapılır. Bir noktaya baktırmak için açıyı hesapla:

```javascript
function bakisAcisi(kimden, kime, gozFarki)
{
    var a = kimden.getPosition(), h = kime.getPosition();
    var dx = h.x - a.x;
    var dy = (h.y + gozFarki) - (a.y + 1.62);
    var dz = h.z - a.z;
    var yatay = Math.sqrt(dx * dx + dz * dz);

    return {
        yaw: Math.atan2(-dx, dz) * 180 / Math.PI,
        pitch: -Math.atan2(dy, yatay) * 180 / Math.PI
    };
}

var b = bakisAcisi(p, hedef, 1.4);

p.setRotations(b.pitch, b.yaw, b.yaw);
```

Hesabın açıklaması [yön hesaplama](../hedefleme/yon-hesaplama.md) sayfasında.

Sürekli zorla bakış (`ZorlaBakis.js`): her tick açıyı yeniden hesapla ve uygula. Yumuşak dönüş için farkın bir kısmını ekle; yaw farkını -180 ile 180 arasına sar, yoksa kamera uzun yoldan döner.

```javascript
var YUMUSAK = 0.3;      // 1.0 = anında kilit

function aciFarki(a, b)
{
    var f = b - a;

    while (f > 180) f -= 360;
    while (f < -180) f += 360;

    return f;
}

function dongu(ctx)
{
    var oyuncu = ctx.getServer().getPlayer(ad);

    if (!oyuncu) return;

    var st = oyuncu.getStates();

    if (st.getNumber("zb_aktif") !== 1 || st.getNumber("zb_kimlik") !== kimlik) return;

    var hedef = ctx.getServer().getPlayer(HEDEF_ADI);

    if (!hedef) { st.setNumber("zb_aktif", 0); return; }

    var b = bakisAcisi(oyuncu, hedef, 1.4);
    var yaw = oyuncu.getYaw(), pitch = oyuncu.getPitch();
    var yeniYaw = yaw + aciFarki(yaw, b.yaw) * YUMUSAK;

    oyuncu.setRotations(pitch + (b.pitch - pitch) * YUMUSAK, yeniYaw, yeniYaw);
    ctx.scheduleScript(0, dongu);       // 0 = sonraki tick
}
```
