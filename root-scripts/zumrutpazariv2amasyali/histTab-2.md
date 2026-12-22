# zumrutpazariv2amasyali.js — histTab() (satır 1001)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](histTab.md) · [sonraki](histTab-3.md)

```javascript
    if (all.length > 0)
    {
        if (v.hc)
        {
            f.button("Evet, sil").id("hclear_ok").w(60).h(16).background(0xc62828);
            f.button("Vazge\u00e7").id("hclear_no").w(52).h(16).background(0x455a64);
        }
        else
        {
            f.button("Temizle").id("hclear").w(60).h(16).background(0x5d2a2a).tooltip("Ge\u00e7mi\u015f listesini siler (istatistikler korunur)");
        }
    }

    // --- filtrele
    var list = [];

    for (i = 0; i < all.length; i++)
    {
        if (v.hf === "s" && all[i].y !== "s") continue;
        if (v.hf === "b" && all[i].y === "s") continue;

        list.push(all[i]);
    }

    var pages = Math.max(1, Math.ceil(list.length / CFG.histPerPage));

    v.hp = Math.max(0, Math.min(v.hp, pages - 1));

    if (list.length === 0)
    {
        col.label(all.length === 0 ? "Hen\u00fcz bir i\u015flem yok." : "Bu filtrede kay\u0131t yok.").h(44).color(0x78909c).labelAnchor(0.5, 0.5);

        return;
    }

    // --- tablo ba\u015fl\u0131\u011f\u0131 (kolon geni\u015fliklerini sat\u0131rlarla ayn\u0131 tutar)
    var hbg = C(0x70, 0x0e2a1e);
    var hd = col.row(2);

    hd.getCurrent().h(14);
    hd.label("").w(16).h(14).background(hbg);
    hd.label("").w(20).h(14).background(hbg);
    hd.label("  \u00dcR\u00dcN").h(14).color(0x78909c).background(hbg).labelAnchor(0, 0.5);
    hd.label("KAR\u015eI TARAF").w(92).h(14).color(0x78909c).background(hbg).labelAnchor(0, 0.5);
    hd.label("TUTAR").w(84).h(14).color(0x78909c).background(hbg).labelAnchor(1, 0.5);
    hd.label("ZAMAN").w(66).h(14).color(0x78909c).background(hbg).labelAnchor(1, 0.5);
```
