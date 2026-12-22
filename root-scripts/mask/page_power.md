# mask.js — page_power() (satır 849)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](page_power-2.md)

```javascript
function page_power(X, col)
{
    var cf = cfgGet(X.st);
    var wearing = wearsMask(X.p);
    var cd = secLeft(gnum(NS + "cd." + X.uid));
    var gms = onlineGMs(X.c, cf);
    var me = isGM(cf, X.name);
    var i;

    head(col, "G\u00fc\u00e7 Paneli");

    card(col, [
        ["Maske durumu: " + (wearing ? "KAFANDA TAKILI" : "tak\u0131l\u0131 de\u011fil"), wearing ? 0x69f0ae : 0xff8a80],
        [wearing ? "Grand Master seni g\u00f6remiyor." : "M\u00fch\u00fcrl\u00fc bir e\u015fyay\u0131 kafana tak (ba\u015fl\u0131k yuvas\u0131).", wearing ? 0xb388ff : 0x90a4ae]
    ], C(0x66, 0x2a1450));

    stats(col, [
        ["Menzil", cf.range + " blok", 0x81d4fa],
        ["\u00c7arpma s\u00fcresi", cf.stun + " sn", 0xffc857],
        ["Bekleme", cf.cd + " sn", 0xce93d8],
        ["Haz\u0131r m\u0131?", cd > 0 ? cd + " sn" : "HAZIR", cd > 0 ? 0xff8a80 : 0x69f0ae]
    ]);

    head(col, "Grand Master");

    if (gms.length === 0) line(col, "\u015eu anda \u00e7evrimd\u0131\u015f\u0131.", 0x78909c);

    var target = null;

    for (i = 0; i < gms.length; i++)
    {
        var gm = gms[i];
        var near = sameWorld(gm, X.p) ? dist(gm.getPosition(), X.p.getPosition()) : 9999;
        var stl = secLeft(gnum(NS + "st." + String(gm.getUniqueId())));

        if (near <= cf.range && (!target || near < target.d)) target = {p: gm, d: near};

        if (me && String(gm.getUniqueId()) === X.uid) near = 0;
```
