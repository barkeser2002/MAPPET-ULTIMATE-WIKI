# ezo8.js — main() (satır 1264)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
    var ground = zeminBul(
        c.getWorld(),
        start.x,
        start.y,
        start.z
    );

    if (!ground) {
        mesaj(p, "Oyuncunun inebilecegi guvenli zemin bulunamadi.");
        return;
    }

    // Morph bazlarını kaydet.

    var sahipBaz = tabanHazirla(sahipBase);
    var hedefBaz = tabanHazirla(hedefBase);

    var d = {
        tick: 0,

        sahip: sahipAdi,
        hedef: hedefAdi,

        token: token,

        sahipBase: sahipBase,
        hedefBase: hedefBase,

        sahipBaz: sahipBaz,
        hedefBaz: hedefBaz,

        baslangic: start,
        zemin: ground
    };

    // Eski boğma döngüsüne durma işareti ver.
    // Eski scriptin ST_RELEASE kontrolü bunu okuyacak.

    ts.setString(ST_RELEASE, "1");

    AKTIF_KISILER[sahipAdi] = token;

    var q = konum(p);

    snd(
        c.getWorld(),
        "block.beacon.deactivate",
        q.x, q.y, q.z,
        1.0, 0.8
    );

    mesaj(p, hedefAdi + " serbest birakiliyor.");

    c.scheduleScript(1, function (ctx) {
        animasyon(ctx, d);
    });
}
```
