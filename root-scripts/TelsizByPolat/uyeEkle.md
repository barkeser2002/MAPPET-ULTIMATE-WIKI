# TelsizByPolat.js — uyeEkle() (satır 1024)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function uyeEkle(c, p, ctx)
{
    var gid = String(p.getStates().getString("wp_karsi"));
    var hata = ctx.get("hata");

    if (grupSahibi(c, gid) !== p.getName())
    {
        hata.label("Sadece grubu kuran kişi üye ekleyebilir.");
        return;
    }

    var girilen = String(ctx.getData().getString("uye_no")).trim();

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    var kisi = numaraSahibi(c, girilen);

    if (kisi === "")
    {
        hata.label("Bu numara kayıtlı değil.");
        return;
    }

    if (grupUyesiMi(c, gid, kisi))
    {
        hata.label("Bu kişi zaten grupta.");
        return;
    }

    if (grupUyeleri(c, gid).length >= MAKS_GRUP_UYE)
    {
        hata.label("Grup en fazla " + MAKS_GRUP_UYE + " kişi olabilir.");
        return;
    }

    if (gruplarim(c, kisi).length >= MAKS_GRUP_SAYISI)
    {
        hata.label("Bu kişi en fazla " + MAKS_GRUP_SAYISI + " gruba üye olabilir.");
        return;
    }

    gruba_ekle(c, gid, kisi);

    var uye = c.getServer().getPlayer(kisi);

    if (uye)
    {
        uye.send("§a[Grup] " + etiket(c, p.getName()) + " seni bir gruba ekledi: " + grupAdi(c, kisi, gid));
    }

    grupYonetAc(c, p, gid);
}
```
