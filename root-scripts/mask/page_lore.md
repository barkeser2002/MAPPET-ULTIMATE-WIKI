# mask.js — page_lore() (satır 1076)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_lore(X, col)
{
    head(col, "Hi\u00e7bir Y\u00fcz");

    textBlock(col, "Kendisi bir maskeye sahiptir. Kendisine ait kalede bu maskeyi korumal\u0131 ve y\u00fcceli\u011fini korumal\u0131d\u0131r.", 0xffe082, C(0x55, 0x3a1a63));
    textBlock(col, "Bu maskeyi takan ki\u015fileri GRAND MASTER g\u00f6remez.", 0xcfd8dc);
    textBlock(col, "Bu maskeyi takan ki\u015filer GRAND MASTER'\u0131 " + cfgGet(X.st).stun + " saniyeli\u011fine \u00e7arpt\u0131rabilir.", 0xcfd8dc);

    gap(col, 4);
    head(col, "Nas\u0131l kullan\u0131l\u0131r?");
    textBlock(col, "1) Yetkililer, M\u00fch\u00fcr At\u00f6lyesi'nden bir e\u015fyay\u0131 m\u00fch\u00fcrler.", 0xb0bec5);
    textBlock(col, "2) E\u015fyay\u0131 kafana tak. Grand Master menzilde ve bak\u0131\u015f a\u00e7\u0131nda oldu\u011funda g\u00f6zleri karar\u0131r, seni g\u00f6remez.", 0xb0bec5);
    textBlock(col, "3) G\u00fc\u00e7 Paneli'nden ya da 'power' tu\u015fuyla Grand Master'\u0131 \u00e7arpt\u0131r: hareket edemez, kazamaz, vuramaz.", 0xb0bec5);
    textBlock(col, "Not: Maske, kalenin ve efsanenin simgesidir. Onu korumak, onu ta\u015f\u0131yanlar\u0131n g\u00f6revidir.", 0x90a4ae, C(0x33, 0x1c1030));
}
```
