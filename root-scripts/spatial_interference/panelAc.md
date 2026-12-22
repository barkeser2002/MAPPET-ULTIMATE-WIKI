# spatial_interference.js — panelAc() (satır 1390)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](panelAc-2.md)

```javascript
// ---------------------------------------------------
//  YÖNETİM PANELİ - sayfa
// ---------------------------------------------------
function panelAc(c)
{
    var p = c.getSubject();
    var nav = navOku(p);
    var veri = veriOku(c);
    var X = { c: c, p: p, nav: nav, veri: veri };
    var ui = mappet.createUI(c, "panelHandler").background().paused(false);
    var i;

    X.ui = ui;

    var z = bolgeBul(veri, nav.sel);

    if (z === null && veri.zonlar.length > 0) z = veri.zonlar[0];
    if (z !== null && nav.v._z !== z.id) bolgedenForm(z, nav);

    nav.sel = z !== null ? z.id : "";

    kabuk(X);

    var g = ui.graphics();

    yer(g, 0, 0, W, H);

    // ---- sol: bölge listesi ----
    g.rect(8, 40, 144, 174, argb(0x66, 0x000000));
    g.rect(8, 40, 144, 1, argb(0x88, 0x00F5FF));
    etiket(ui, null, S + "b" + S + "lBÖLGELER " + S + "8(" + veri.zonlar.length + "/" + MAKS_BOLGE + ")", 12, 42, 136, 10, 0xFFFFFF, 0);

    var sayfaBoyut = 8;
    var toplamSayfa = Math.max(1, Math.ceil(veri.zonlar.length / sayfaBoyut));

    nav.pg = sinirla(nav.pg, 0, toplamSayfa - 1);

    for (i = 0; i < sayfaBoyut; i++)
    {
        var idx = nav.pg * sayfaBoyut + i;

        if (idx >= veri.zonlar.length) break;

        var zz = veri.zonlar[idx];
        var secili = (z !== null && zz.id === z.id);
        var ry = 54 + i * 18;

        dugme(ui, "b_z" + i, "", 10, ry, 140, 16, secili ? argb(0xFF, 0x0B3A4A) : argb(0xFF, 0x0B1420));
        etiket(ui, null, (zz.aktif ? S + "a● " : S + "c○ ") + (secili ? S + "f" + S + "l" : S + "f") + kisalt(zz.ad, 15) + S + "8 " + (zz.sek === "kutu" ? "kutu" : "küre"), 14, ry, 134, 16, 0xFFFFFF, 0);
    }
```
