# Örnek: Zamanlı etkinlik

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](zamanli-etkinlik.md) · [sonraki](zamanli-etkinlik-3.md)

## Kod (devam)

```javascript
// Etkinlik açık mı, değilse kaç dakika sonra başlıyor. Gece yarısını aşan saatler de çalışır
function konum(e, simdi)
{
    var bas = dakika(e.bas), uzunluk = (dakika(e.bit) - bas + GUN) % GUN || GUN, r = { acik: false, kalan: HAFTA };

    for (var i = 0; i < e.gunler.length; i++)
    {
        var gecen = (simdi - e.gunler[i] * GUN - bas + 2 * HAFTA) % HAFTA;

        if (gecen < uzunluk) r.acik = true;

        r.kalan = Math.min(r.kalan, HAFTA - gecen);
    }

    return r;
}

function main(c)
{
    var simdi = haftaDk(), onceki = mappet.get("etkinlik.dk");

    // Aynı dakikayı bir kez işle
    if (onceki !== null && Number(onceki) === simdi) return;

    mappet.set("etkinlik.dk", simdi);

    var st = c.getServer().getStates();
    var acikEtki = ETKINLIKLER.filter(function (e) { return konum(e, simdi).acik; }).map(function (e) { return e.etki; });

    ETKINLIKLER.forEach(function (e)
    {
        var k = konum(e, simdi);

        if (!k.acik && UYARI_DK.indexOf(k.kalan) >= 0) duyur(c, "§e" + e.ad + " " + k.kalan + " dakika sonra başlıyor.");

        // Durum state'ten okunur: sunucu etkinlik sırasında yeniden başlasa da doğru kalır
        if (k.acik && st.getNumber(e.etki) !== 1)
        {
            st.setNumber(e.etki, 1);
            basla(c, e);
        }
        else if (acikEtki.indexOf(e.etki) < 0 && st.getNumber(e.etki) === 1)
        {
            st.setNumber(e.etki, 0);
            duyur(c, "§7" + e.ad + " bitti.");
        }
    });
}
```
