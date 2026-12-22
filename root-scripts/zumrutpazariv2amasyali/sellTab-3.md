# zumrutpazariv2amasyali.js — sellTab() (satır 804)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](sellTab-2.md)

```javascript
    right.label("Aktif ilan: " + mine + " / " + CFG.maxListings + "   \u2022   S\u00fcre: " + (CFG.ttlDays > 0 ? CFG.ttlDays + " g\u00fcn" : "s\u00fcresiz")).h(12).color(0x90a4ae);

    var br = right.row(4);

    br.getCurrent().h(22);
    br.button("\u0130lana Koy").id("sell_confirm").h(22).background(0x00a152).enabled(picked !== null);
    br.button("Temizle").id("sell_clear").w(70).h(22).background(0x37474f);
}
```
