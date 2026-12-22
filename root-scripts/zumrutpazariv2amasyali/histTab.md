# zumrutpazariv2amasyali.js — histTab() (satır 1001)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](histTab-2.md)

```javascript
function histTab(col, st, me, v)
{
    var s = getJSON(st, "market.s." + me, {e: 0, s: 0, so: 0, bo: 0});
    var all = getJSON(st, "market.h." + me, []);
    var net = s.e - s.s;
    var nSold = 0, nBought = 0, i;

    for (i = 0; i < all.length; i++)
    {
        if (all[i].y === "s") nSold++;
        else nBought++;
    }

    // --- ozet kartlari
    col.label("\u00d6zet").h(12).color(0x69f0ae);

    var cards = col.row(4);

    cards.getCurrent().h(30);
    statCard(cards, "TOPLAM KAZAN\u00c7", "+" + s.e + " " + Z, 0x69f0ae, C(0x60, 0x0b3d2b));
    statCard(cards, "TOPLAM HARCAMA", "-" + s.s + " " + Z, 0xff8a80, C(0x60, 0x4a1414));
    statCard(cards, net >= 0 ? "NET K\u00c2R" : "NET ZARAR", (net >= 0 ? "+" : "") + net + " " + Z, net >= 0 ? 0xffe082 : 0xff8a80, C(0x60, 0x4a3a0a));
    statCard(cards, "\u0130\u015eLEM SAYISI", s.so + " sat\u0131\u015f \u2022 " + s.bo + " al\u0131\u015f", 0x80d8ff, C(0x60, 0x0b3a4a));

    // --- filtre + temizle
    var f = col.row(4);

    f.getCurrent().h(16);
    f.button("T\u00fcm\u00fc (" + all.length + ")").id("hf.all").w(84).h(16).background(v.hf === "all" ? 0x00a152 : 0x23332c);
    f.button("Sat\u0131\u015flar (" + nSold + ")").id("hf.s").w(84).h(16).background(v.hf === "s" ? 0x00a152 : 0x23332c);
    f.button("Al\u0131\u015flar (" + nBought + ")").id("hf.b").w(84).h(16).background(v.hf === "b" ? 0x00a152 : 0x23332c);
    f.label("").h(16);
```
