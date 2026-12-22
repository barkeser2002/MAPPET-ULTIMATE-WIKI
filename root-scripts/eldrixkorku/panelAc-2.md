# eldrixkorku.js — panelAc() (satır 3273)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](panelAc.md)

```javascript
        listeKur(ui, tab, sp, d, CX, BY, sp.lw, lh);
    }

    if (sp.yazilar)
    {
        for (i = 0; i < sp.yazilar.length; i++) yaziKur(ui, sp.yazilar[i], d, CX, sp.lw);
    }

    for (i = 0; i < sp.kont.length; i++) kontrolKur(ui, tab, sp, sp.kont[i], d);

    if (sp.acik) acikKur(ui, tab, sp, d);

    if (tab === "gosteri") gosteriKur(ui, c, p, cfg, d);
    else if (tab === "skin") skinKur(ui, c, p, cfg, d);

    // Alt çubuk
    etiket(ui, "hdr_hedef", S + "7Hedef: " + S + "b" + uiMetin(hedefEtiketi(cfg.hedef)), 8, BAR_Y, 150, 12, 0xFFFFFF);
    etiket(ui, "durum", durumSatiri(msg), 162, BAR_Y, 270, 12, 0xFFFFFF);

    dugme(ui, "uygula", "UYGULA", 8, BTN_Y, 126, 20, 0xFF1F8F5F);
    dugme(ui, "kuyruk_ekle", "KUYRUĞA EKLE", 139, BTN_Y, 106, 20, 0xFF2A5DB0);
    dugme(ui, "durdur", "DURDUR", 250, BTN_Y, 96, 20, 0xFFB02A3A);
    dugme(ui, "kapat", "KAPAT", 351, BTN_Y, 80, 20, 0xFF3A3A4A);

    p.openUI(ui, true);
}
```
