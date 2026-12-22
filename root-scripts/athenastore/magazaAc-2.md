# athenastore.js — magazaAc() (satır 594)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](magazaAc.md) · [sonraki](magazaAc-3.md)

```javascript
    // --- Satıcı durumu / bir kerelik mesaj ---
    var cevrimici = (oyuncuBul(c, SATICI) !== null);
    var durumMetni = msg !== "" ? msg : (cevrimici ? S + "a● " + S + "7" + SATICI + ": " + S + "aÇevrimiçi" : S + "8● " + SATICI + ": Çevrimdışı");

    etiket(ui, "durum", durumMetni, 320, 44, 112, 16, 0xFFFFFF, 0);

    // --- Ürün listesi ---
    if (liste.length === 0)
    {
        etiket(ui, null, S + "8Burada henüz ürün yok", 12, 120, 148, 12, 0xFFFFFF, 0.5);
        etiket(ui, null, S + "8Ürünleri ★ ile favorile", 12, 134, 148, 12, 0xFFFFFF, 0.5);
    }

    var bas = sayfa * satir;

    for (i = 0; i < satir && bas + i < liste.length; i++)
    {
        var u = liste[bas + i];
        var secili = (sec !== null && u.id === sec.id);
        var ry = 66 + i * 18;
        var rb = dugme(ui, "u_" + u.id, "", 10, ry, 152, 16, secili ? argb(0xFF, 0x6B5010) : argb(0xFF, 0x121B33));

        rb.tooltip(u.ad, 0);

        // ikon
        var gm = GORSELLER[u.id];
        var gi = ui.graphics();

        yer(gi, 12, ry + 1, 14, 14);

        if (gm !== undefined)
        {
            gorselCiz(gi, gm.i, 0, 0, 1);
        }
        else
        {
            gi.rect(argb(0xFF, 0x000000 | u.renk));
        }

        // vurgu çizgisi (ürün rengi)
        var gv = ui.graphics();

        yer(gv, 10, ry, 2, 16);
        gv.rect(argb(0xFF, u.renk));

        etiket(ui, null, (secili ? S + "e" + S + "l" : S + "f") + kisalt(u.ad, 16), 30, ry, 110, 16, 0xFFFFFF, 0);

        if (favMi(p, u.id)) etiket(ui, null, S + "e★", 146, ry, 14, 16, 0xFFFFFF, 0.5);
    }
```
