# TelsizByPolat.js — kimeOnayla() (satır 746)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function kimeOnayla(c, p, ctx)
{
    var girilen = String(ctx.getData().getString("hedef")).trim();
    var hata = ctx.get("hata");

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    var partner = numaraSahibi(c, girilen);

    if (partner === "")
    {
        hata.label("Bu numara kayıtlı değil.");
        return;
    }

    if (partner === p.getName())
    {
        hata.label("Kendi numarana yazamazsın.");
        return;
    }

    ozelSohbetAc(c, p, partner);
}
```
