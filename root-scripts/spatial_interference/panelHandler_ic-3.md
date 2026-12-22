# spatial_interference.js — panelHandler_ic() (satır 1630)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](panelHandler_ic-2.md)

```javascript
        sonra(c, 3, function (e) { testEt(e, p, zid); });
        msg = S + "e⚡ Test çalışıyor...";
    }
    else if (last === "b_ui")
    {
        veri.ayar.ui = !veri.ayar.ui;
    }
    else if (last === "b_hafif")
    {
        veri.ayar.hafif = !veri.ayar.hafif;
    }
    else if (last === "b_acil")
    {
        veriYaz(c, veri);
        siDurdur(c);
        veri = veriOku(c);
        nav.v._z = "";
        msg = S + "cACİL DURDURMA: tüm bölgeler kapatıldı.";
    }
    else if (last === "b_kapat")
    {
        veriYaz(c, veri);
        navYaz(p, nav);
        p.closeUI();

        return;
    }
    else if (last === "b_kaydet")
    {
        msg = S + "aKaydedildi.";
    }
    else
    {
        yeniden = false;
    }

    veriYaz(c, veri);
    ensureLoop(c);
    navYaz(p, nav);

    if (yeniden)
    {
        if (msg !== null)
        {
            nav.mesaj = msg;
            navYaz(p, nav);
        }

        panelAc(c);
    }
    else if (msg !== null)
    {
        var dl = ctx.get("durum");

        if (dl !== null) dl.label(msg);
    }
}
```
