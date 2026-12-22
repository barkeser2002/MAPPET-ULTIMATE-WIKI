# eldrixkorku.js — yap_ekran() (satır 2292)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yap_ekran.md)

```javascript
        // Gösteriyi kendi üzerinde deneyen sahibi için paneli geri aç
        if (kendi) panelAc(e);
    });

    // Yedek kapatıcı: hiçbir durumda oyuncu ekranda takılı kalmasın
    sonra(c, sureTick + 30, function (e)
    {
        var hh = oyuncuBul(e, ad);

        if (hh === null || Number(hh.getStates().getNumber(K_SAHNE)) !== no) return;

        sahneSonlandir(hh);

        if (kendi) panelAc(e);
    });

    return "Ekran (" + p.sahne + ") → " + ad + (kilit ? " [kilitli " + Math.round(sn) + " sn]" : "");
}
```
