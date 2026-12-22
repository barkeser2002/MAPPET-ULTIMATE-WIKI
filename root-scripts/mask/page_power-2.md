# mask.js — page_power() (satır 849)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](page_power.md) · [sonraki](page_power-3.md)

```javascript
        entry(col, {
            t1: String(gm.getName()), c1: 0xffc857,
            t2: stl > 0 ? "\u00c7ARPILMI\u015e: " + stl + " sn kald\u0131" : (near < 9000 ? Math.round(near) + " blok uzakta" : "ba\u015fka boyutta"),
            c2: stl > 0 ? 0xff5252 : 0x90a4ae,
            r1: near <= cf.range ? "MENZ\u0130LDE" : "uzak", rc: near <= cf.range ? 0x69f0ae : 0x90a4ae, rw: 70, h: 26
        });
    }

    gap(col, 2);

    var reason = "";

    if (!wearing) reason = "\u00d6nce maskeyi kafana takmal\u0131s\u0131n.";
    else if (cd > 0) reason = "G\u00fc\u00e7 dinleniyor: " + cd + " sn.";
    else if (gms.length === 0) reason = "Grand Master \u00e7evrimd\u0131\u015f\u0131.";
    else if (!target) reason = "Grand Master menzilde de\u011fil.";
    else if (secLeft(gnum(NS + "st." + String(target.p.getUniqueId()))) > 0) reason = "Grand Master zaten \u00e7arp\u0131lm\u0131\u015f.";

    var r = col.row(3);

    r.getCurrent().h(28);
    r.button("\u26A1 GRAND MASTER'I \u00c7ARP  (" + cf.stun + " sn)").id("pw.stun").h(28)
     .background(reason ? 0x2a2a33 : 0x7b2fd6).enabled(!reason);

    line(col, reason ? reason : "G\u00fc\u00e7 haz\u0131r! Butona bas ya da 'power' tu\u015funu kullan.", reason ? 0xffab91 : 0x69f0ae, 11);

    if (me) textBlock(col, "Sen Grand Master's\u0131n: maskeyi takanlar menzilinde ve bak\u0131\u015f a\u00e7\u0131nda oldu\u011funda g\u00f6zlerin karar\u0131r, onlar\u0131 g\u00f6remezsin. Maske sahipleri seni " + cf.stun + " saniyeli\u011fine \u00e7arpt\u0131rabilir.", 0xcfd8dc, C(0x55, 0x3a1a63));

    if (X.forger)
    {
        head(col, "Maskeli Oyuncular (\u00e7evrimi\u00e7i)");

        var list = X.c.getServer().getAllPlayers();
        var n = 0;
```
