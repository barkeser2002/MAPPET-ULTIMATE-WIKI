# guctasi.js — page_powers() (satır 1361)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_powers(X, g, ui)
{
    var set = X.set;
    var defs = [
        {x: 124, y: 52, col: 0xab47bc, n: "G\u00dc\u00c7 YUMRU\u011eU", d: "Yumru\u011fun savurma g\u00fcc\u00fc.", s: ["n_pnF", "Savurma g\u00fcc\u00fc", 1, 5, set.pnF, ""]},
        {x: 320, y: 52, col: 0xce93d8, n: "G\u00dc\u00c7 I\u015eINI", d: "I\u015f\u0131n\u0131n s\u00fcresi.", s: ["n_bmS", "I\u015f\u0131n s\u00fcresi", 2, 10, set.bmS, " sn"]},
        {x: 124, y: 126, col: 0x8e6bd8, n: "YER PAR\u00c7ALAMA", d: "\u015eok dalgas\u0131n\u0131n yar\u0131\u00e7ap\u0131.", s: ["n_slR", "Yar\u0131\u00e7ap", 4, 20, set.slR, " blok"]},
        {x: 320, y: 126, col: 0xe040fb, n: "NOVA", d: "Patlaman\u0131n yar\u0131\u00e7ap\u0131.", s: ["n_nvR", "Yar\u0131\u00e7ap", 8, 30, set.nvR, " blok"]},
        {x: 124, y: 200, col: 0xffb300, n: "A\u015eIRI Y\u00dcKLEME", d: "G\u00fc\u00e7 ve diren\u00e7 seviyesi.", s: ["n_ovL", "Seviye", 1, 4, set.ovL, ""]}
    ];

    for (var i = 0; i < defs.length; i++)
    {
        var d = defs[i];

        dcard(g, d.x, d.y, 188, 68, d.col, false);
        T(g, d.n, d.x + 10, d.y + 8, lite(d.col), 0);
        T(g, d.d, d.x + 10, d.y + 19, 0xb7a3c9, 0);
        dslider(g, ui, X, d.s[0], d.s[1], d.x + 10, d.y + 34, 168, d.s[2], d.s[3], d.s[4], d.s[5]);
    }

    dcard(g, 320, 200, 188, 68, GOLD, false);
    T(g, "KAYDET", 330, 208, GOLD, 0);
    T(g, "G\u00fc\u00e7lerin ayarlar\u0131 kaydedilir.", 330, 219, 0xb7a3c9, 0);
    dbtn(g, ui, "st.save", 330, 236, 168, 22, "G\u00dc\u00c7LER\u0130 KAYDET", 0x2e9e5b, true, "Ayarlar\u0131 kaydet");
}
```
