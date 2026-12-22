# zumrutpazariv2amasyali.js — sellTab() (satır 804)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sellTab.md) · [sonraki](sellTab-3.md)

```javascript
    // --- sag: adet, fiyat, piyasa, onay
    var right = wrap.column(5);

    right.label("2) Adet ve fiyat").h(11).color(0x69f0ae);

    var r1 = right.row(4);

    r1.getCurrent().h(16);
    r1.label("Adet").w(86).h(16).color(0xb0bec5);
    r1.trackpad(v.qty).id("qty").limit(1, count, true).h(16);

    var r2 = right.row(4);

    r2.getCurrent().h(16);
    r2.label("Fiyat (" + Z + ")").w(86).h(16).color(0xb0bec5);
    r2.trackpad(v.price).id("price").limit(1, CFG.maxPrice, true).amplitudes(1, 0.2, 10).h(16);

    right.label(netText(v.price)).id("net").h(12).color(0xffd54f);
    right.label(unitText(v.price, v.qty)).id("unit").h(12).color(0x80cbc4);

    if (picked)
    {
        var sim = similar(all, String(picked.getItem().getId()));

        right.label(sim.n > 0
            ? "Piyasa: en ucuz " + fmt(sim.min) + "/adet  \u2022  ort. " + fmt(sim.avg) + "/adet (" + sim.n + " ilan)"
            : "Piyasada benzer ilan yok, fiyat\u0131 sen belirle.").h(12).color(0x90a4ae);
    }
    else
    {
        right.label("E\u015fya se\u00e7ince piyasa fiyat\u0131 g\u00f6sterilir.").h(12).color(0x607d8b);
    }

    var qr = right.row(3);

    qr.getCurrent().h(16);
    qr.button("Piyasa").id("q_market").h(16).background(0x00796b).enabled(picked !== null).tooltip("Ortalama birim fiyat x adet");
    qr.button("En ucuz -%5").id("q_under").w(80).h(16).background(0x00796b).enabled(picked !== null).tooltip("Piyasadaki en ucuz ilandan %5 daha ucuz");
    qr.button("-10%").id("q_minus").w(40).h(16).background(0x37474f);
    qr.button("+10%").id("q_plus").w(40).h(16).background(0x37474f);
```
