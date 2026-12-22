# eldrixkorku.js — skinIslem() (satır 3544)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](skinIslem.md)

```javascript
            if (sh === "") r.mesaj = S + "cSkin alınamadı.";
            else
            {
                d.skin_deger = sh;

                if (kirp(d.skin_ad) === "") d.skin_ad = String(o.getName());

                r.mesaj = S + "aSkin alındı: " + S + "f" + o.getName() + S + "a. Kaydetmeyi unutma.";
            }
        }
    }
    else if (last === "s_kaydet")
    {
        var yeniAd = kirp(d.skin_ad).replace(/[|{}"\\]/g, "");
        var deger = kirp(d.skin_deger);

        if (yeniAd === "" || deger === "") r.mesaj = S + "cAd ve değer boş olmamalı.";
        else
        {
            var k2 = jsonOku(st, K_SKIN, {});

            k2[yeniAd.substring(0, 24)] = skinTemizle(deger);
            jsonYaz(st, K_SKIN, k2);
            d.skinsec = yeniAd.substring(0, 24);
            r.mesaj = S + "aKaydedildi: " + S + "f" + yeniAd.substring(0, 24);
        }
    }

    return r;
}
```
