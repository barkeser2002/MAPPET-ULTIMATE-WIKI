# TelsizByPolat.js — numaraOnayla() (satır 693)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function numaraOnayla(c, p, ctx)
{
    var girilen = String(ctx.getData().getString("numara")).trim();
    var hata = ctx.get("hata");

    if (!numaraGecerliMi(girilen))
    {
        hata.label("Numara tam olarak 4 rakamdan oluşmalı.");
        return;
    }

    if (YASAKLI_NUMARALAR.indexOf(girilen) !== -1)
    {
        hata.label("Bu numara kullanılamaz, başka bir numara seç.");
        return;
    }

    var sahip = numaraSahibi(c, girilen);

    if (sahip !== "" && sahip !== p.getName())
    {
        hata.label("Bu numara başkası tarafından kullanılıyor.");
        return;
    }

    var g = sunucuDurum(c);
    var eski = numaraAl(c, p.getName());

    if (eski !== "" && eski !== girilen)
    {
        g.reset("wp_num_" + eski);
    }

    g.setString("wp_num_" + girilen, p.getName());
    g.setString("wp_isim_" + p.getName(), girilen);

    p.send("§a[Mesaj] Numaran: " + girilen);
    anaEkranAc(c, p);
}
```
