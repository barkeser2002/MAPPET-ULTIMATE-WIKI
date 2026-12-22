# mask.js — page_forge() (satır 970)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_forge-2.md)

```javascript
function page_forge(X, col)
{
    var inv = X.p.getInventory();
    var picked = null;
    var i;

    head(col, "M\u00fch\u00fcr At\u00f6lyesi");
    line(col, "Envanterindeki bir e\u015fyaya Grand Master'\u0131n Maskesi g\u00fcc\u00fcn\u00fc m\u00fch\u00fcrle. E\u015fya kafaya tak\u0131labilen bir e\u015fya olmal\u0131 (ba\u015fl\u0131k, kafa, balkaba\u011f\u0131, mod \u015fapkas\u0131...).", 0x78909c, 11);

    if (X.v.slot >= 0 && X.v.slot < inv.size())
    {
        var s = inv.getStack(X.v.slot);

        if (!s.isEmpty() && sig(s) === X.v.sig) picked = s;
    }

    if (picked === null)
    {
        X.v.slot = -1;
        X.v.sig = "";
    }

    var sealed = picked ? isMask(picked) : false;
    var wrap = col.row(16);

    wrap.getCurrent().h(150);

    var left = wrap.column(4);

    left.getCurrent().w(150);
    left.label("1) E\u015fya se\u00e7").h(11).color(0xb388ff);

    if (picked) left.item(picked).id("pick").wh(44, 44).tooltip("Ba\u015fka e\u015fya se\u00e7mek i\u00e7in t\u0131kla");
    else left.item().id("pick").wh(44, 44).tooltip("T\u0131kla ve envanterinden bir e\u015fya se\u00e7");

    var name = picked ? String(picked.getDisplayName()) : "";
    var info = picked
        ? name + "\n" + picked.getCount() + " adet\n" + (sealed ? "ZATEN M\u00dcH\u00dcRL\u00dc" : "M\u00fch\u00fcrlenebilir")
        : "Kutuya t\u0131klay\u0131p envanterinden bir e\u015fya se\u00e7. Y\u0131\u011f\u0131nsa tek bir tanesi m\u00fch\u00fcrlenir.";

    left.text(info).h(70).color(sealed ? 0xce93d8 : 0xb0bec5, false);

    var right = wrap.column(5);

    right.label("2) Ad ve g\u00f6r\u00fcn\u00fcm").h(11).color(0xb388ff);
```
