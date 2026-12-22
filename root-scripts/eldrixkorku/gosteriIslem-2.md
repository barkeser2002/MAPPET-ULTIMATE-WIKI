# eldrixkorku.js — gosteriIslem() (satır 3469)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gosteriIslem.md)

```javascript
        if (ad === "") r.mesaj = S + "cBir kayıt adı yaz.";
        else if (last === "g_kaydet")
        {
            if (k.length === 0) r.mesaj = S + "cKuyruk boş, kaydedilecek bir şey yok.";
            else
            {
                kayit[ad] = k;
                jsonYaz(st, K_KAYIT, kayit);
                r.mesaj = S + "aKaydedildi: " + S + "f" + ad + " (" + k.length + " eylem)";
                r.yeniden = true;
            }
        }
        else
        {
            if (kayit[ad] === undefined) r.mesaj = S + "cBu adla kayıt yok: " + ad;
            else
            {
                kuyrukYaz(p, kayit[ad]);
                d.ksec = 0;
                r.mesaj = S + "aYüklendi: " + S + "f" + ad + " (" + kayit[ad].length + " eylem)";
                r.yeniden = true;
            }
        }
    }

    return r;
}
```
