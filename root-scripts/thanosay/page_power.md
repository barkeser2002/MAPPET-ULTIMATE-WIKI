# thanosay.js — page_power() (satır 1127)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- sayfalar
function page_power(X, col)
{
    var cf = X.cf;
    var M = moonGet(X.uid);
    var cd = cdLeft(X.uid);

    head(col, "G\u00fc\u00e7 Paneli");

    card(col, [
        ["Durum:  " + (M ? PHASE[M.ph] : (cd > 0 ? "G\u00fc\u00e7 dinleniyor" : "Haz\u0131r")), M ? 0xffc857 : (cd > 0 ? 0xff8a80 : 0x69f0ae)],
        [M && M.ph === "hold" ? "Ay\u0131 tutuyorsun. Birini ya da bir yeri hedefle ve FIRLAT." : "Ay\u0131 \u00e7a\u011f\u0131r, elinde tut, sonra f\u0131rlat.", 0xb8a6ff]
    ], C(0x66, 0x2d1a63));

    if (M && M.ph === "hold") bar(col, 1 - M.t / (cf.tutmaSn * 20), 0xb8a6ff);

    stats(col, [
        ["Bekleme", cd > 0 ? cd + " sn" : "HAZIR", cd > 0 ? 0xff8a80 : 0x69f0ae],
        ["Hasar", cf.hasar, 0xffc857],
        ["Patlama yar\u0131\u00e7ap\u0131", cf.brad + " blok", 0x81d4fa],
        ["Ay boyutu", cf.boyut, 0xb8a6ff]
    ]);

    var r = col.row(3);

    r.getCurrent().h(28);
    r.button("AYI \u00c7A\u011eIR").id("ay.summon").h(28).background(!M && cd === 0 ? 0x5b3fb8 : 0x2a2a33).enabled(!M && cd === 0);
    r.button("FIRLAT!").id("ay.throw").h(28).background(M && M.ph === "hold" ? 0xc2410c : 0x2a2a33).enabled(!!M && M.ph === "hold");
    r.button("Da\u011f\u0131t").id("ay.cancel").w(70).h(28).background(M && (M.ph === "hold" || M.ph === "pull") ? 0x555a6a : 0x2a2a33).enabled(!!M && (M.ph === "hold" || M.ph === "pull"));

    line(col, "\u00c7a\u011f\u0131r / F\u0131rlat sonras\u0131 panel kapan\u0131r. H\u0131zl\u0131 kullan\u0131m i\u00e7in 'main' fonksiyonunu bir tu\u015fa ba\u011fla: ilk bas\u0131\u015f \u00e7a\u011f\u0131r\u0131r, ikincisi f\u0131rlat\u0131r.", 0x78809c, 11);
}
```
