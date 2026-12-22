# uzaytasi.js — yapPortal() (satır 843)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yapPortal.md)

```javascript
    if (ay.b === "bekle")
    {
        jYaz(p, "uz_bekleyen", a);

        return { ok: true, mesaj: "1. nokta kaydedildi. İkinci noktaya git ve 'Portalı Tamamla'ya bas.", enerjisiz: true };
    }

    if (ay.b.indexOf("konum:") === 0)
    {
        var kk = konumBul(p, ay.b.substring(6));

        if (kk === null) return { ok: false, mesaj: "Seçili konum bulunamadı." };

        B = { d: kk.d, x: kk.x, y: kk.y, z: kk.z, yaw: kk.yaw !== undefined ? kk.yaw : 0 };
    }
    else if (ay.b.indexOf("boyut:") === 0)
    {
        var hd = Number(ay.b.substring(6));

        if (hd === a.d) return { ok: false, mesaj: "Zaten bu boyuttasın; farklı bir boyut seç." };

        var bx = a.x, bz = a.z;

        if (a.d === 0 && hd === -1) { bx = a.x / 8; bz = a.z / 8; }
        else if (a.d === -1 && hd === 0) { bx = a.x * 8; bz = a.z * 8; }
        else if (hd === 1) { bx = 0; bz = 0; }

        B = { d: hd, x: bx, y: Math.max(70, a.y), z: bz, yaw: a.yaw };
    }
    else return { ok: false, mesaj: "Geçersiz hedef noktası." };

    var id = portalKaydet(c, p, a, B);

    portalAcilisEfekti(c, w, p, a);

    return { ok: true, mesaj: "Portal #" + id + " açıldı: " + dimAdi(a.d) + " → " + dimAdi(B.d) };
}
```
