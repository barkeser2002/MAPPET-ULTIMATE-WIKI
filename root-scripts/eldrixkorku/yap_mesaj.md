# eldrixkorku.js — yap_mesaj() (satır 1459)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yap_mesaj-2.md)

```javascript
function yap_mesaj(c, h, p)
{
    var ad = String(h.getName());
    var tur = Math.round(say(p.tur, MT_SOHBET));
    var isim = kirp(p.isim) !== "" ? kirp(p.isim) : "Herobrine";
    var metin = String(p.mesaj === undefined ? "" : p.mesaj);
    var alt = String(p.alt === undefined ? "" : p.alt);
    var sure = Math.max(1, Math.round(say(p.sure, 3) * 20));

    if (p.bozuk === true)
    {
        metin = bozukla(metin);
        alt = bozukla(alt);
    }

    // Daktilo: başlık ve action bar harf harf yazılır
    if (p.daktilo === true && (tur === MT_BASLIK || tur === MT_ACTIONBAR) && metin.length > 0)
    {
        var harf = metin.length;

        if (tur === MT_BASLIK)
        {
            h.sendTitleDurations(0, sure + harf * 2 + 20, 20);
            h.sendSubtitle(alt);
        }

        dongu(c, ad, 2, harf + 1, function (i, e, hh)
        {
            var parca = metin.substring(0, Math.max(1, i));

            if (tur === MT_BASLIK) hh.sendTitle(parca);
            else hh.sendActionBar(parca);

            return true;
        });

        return "Mesaj (" + TURLER[tur] + ", daktilo) → " + ad;
    }
```
