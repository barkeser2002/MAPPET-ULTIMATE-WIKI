# Rehber: Duruma göre animasyon: yürüme, koşu, uçuş pozları

[← Morph ve görünüm](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](duruma-gore-animasyon-2.md)

Animasyon paketleri her birkaç tick'te oyuncunun ne yaptığına bakar, bir durum adı seçer ve o durumun pozunu morph'a yazar. Algılama için gereken her şey API'de var:

```javascript
function girdi(p)
{
    return {
        // yaratıcı modda yerdeyken isFlying() true kalabilir
        ucuyor: p.isFlying() && !p.isOnGround(),
        yerde: p.isOnGround(),
        egil: p.isSneaking(),
        kos: p.isSprinting(),
        su: p.isInWater()
    };
}

// hız: iki tur arasındaki konum farkı (d oyuncu başına tutulan bellek nesnesi)
function hizlar(p, d)
{
    var pos = p.getPosition();
    var vx = pos.x - d.px, vy = pos.y - d.py, vz = pos.z - d.pz;

    d.px = pos.x; d.py = pos.y; d.pz = pos.z;

    return { yatay: Math.sqrt(vx * vx + vz * vz), dikey: vy };
}
```

Durum seçimi (`lokipaket.js`): önce en özel durum, en sonda varsayılan.

```javascript
var HOVER_ESIK = 0.05, HOVER_DIKEY = 0.10, YAVAS_ESIK = 0.20, KOSU_ESIK = 0.25;

function durumSec(g, h)
{
    if (g.ucuyor)
    {
        if (h.yatay < HOVER_ESIK && Math.abs(h.dikey) < HOVER_DIKEY) return "hover";

        return h.yatay < YAVAS_ESIK ? "yavasucus" : "ucus";
    }

    if (!g.yerde || g.su) return "bekle";      // zıplama, düşme, yüzme: poz yok

    if (h.yatay < 0.015) return "bekle";

    return (g.kos || h.yatay > KOSU_ESIK) ? "kosu" : "yuru";
}
```

Döngü yalnızca durum değiştiğinde ya da poz zamana bağlıysa morph'u günceller:
