# TelsizByPolat.js — grupTaslagaEkle() (satır 856)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupTaslagaEkle(c, p, ctx)
{
    var girilen = String(ctx.getData().getString("grup_no")).trim();
    var hata = ctx.get("hata");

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

    if (kisi === p.getName())
    {
        hata.label("Kendini zaten eklemene gerek yok.");
        return;
    }

    var taslak = csvOku(c, "wp_taslak_" + p.getName());

    if (taslak.indexOf(kisi) !== -1)
    {
        hata.label("Bu numara zaten eklendi.");
        return;
    }

    if (taslak.length + 1 >= MAKS_GRUP_UYE)
    {
        hata.label("Grup en fazla " + MAKS_GRUP_UYE + " kişi olabilir.");
        return;
    }

    if (gruplarim(c, kisi).length >= MAKS_GRUP_SAYISI)
    {
        hata.label("Bu kişi en fazla " + MAKS_GRUP_SAYISI + " gruba üye olabilir.");
        return;
    }

    taslak.push(kisi);
    csvYaz(c, "wp_taslak_" + p.getName(), taslak);

    hata.label("");
    ctx.get("grup_no").label("");
    ctx.getData().setString("grup_no", "");
    ctx.get("liste").label("Eklenenler: " + taslak.map(function (k) { return numaraAl(c, k); }).join(", "));
}
```
