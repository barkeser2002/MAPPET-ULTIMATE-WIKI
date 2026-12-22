# uzaytasi.js — yapPortal() (satır 843)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yapPortal-2.md)

```javascript
function yapPortal(c, p)
{
    var ay = portalAyar(p);

    if (portalSayisi(p.getName()) >= AYAR.maxPortal) return { ok: false, mesaj: "En fazla " + AYAR.maxPortal + " açık portalın olabilir." };

    var w = p.getWorld();
    var bekleyen = jOku(p, "uz_bekleyen", null);

    // 2. nokta modunda: bekleyen A varsa bulunduğun yer B olur
    if (bekleyen !== null && ay.b === "bekle")
    {
        var k = konumAl(p);
        var look = p.getLook();
        var b = { d: k.d, x: k.x + look.x * 2.5, y: k.y, z: k.z + look.z * 2.5, yaw: k.yaw + 180 };
        var g = guvenliYer(w, b.x, b.y, b.z);

        if (g !== null) { b.x = g.x; b.y = g.y; b.z = g.z; }

        var id0 = portalKaydet(c, p, bekleyen, b);

        ayarMetinYaz(p, "uz_bekleyen", "");
        portalAcilisEfekti(c, w, p, bekleyen);
        portalAcilisEfekti(c, w, p, b);

        return { ok: true, mesaj: "Portal #" + id0 + " açıldı (iki nokta bağlandı)" };
    }

    // A noktası
    var pos = p.getPosition();
    var a;

    if (ay.a === 0)
    {
        var bb = bakisBlok(p, 30);

        if (!bb.vurdu) return { ok: false, mesaj: "Portal için bir yere bak (30 blok içinde)." };

        a = { d: Number(p.getDimension()), x: bb.x, y: zemineIndir(w, bb.x, bb.y, bb.z), z: bb.z, yaw: Number(p.getYaw()) + 180 };
    }
    else
    {
        var lk = p.getLook();

        a = { d: Number(p.getDimension()), x: pos.x + lk.x * 2.5, y: pos.y, z: pos.z + lk.z * 2.5, yaw: Number(p.getYaw()) + 180 };
    }

    var ga = guvenliYer(w, a.x, a.y, a.z);

    if (ga === null) return { ok: false, mesaj: "Portal için güvenli yer bulunamadı." };

    a.x = ga.x; a.y = ga.y; a.z = ga.z;

    // B noktası
    var B;
```
