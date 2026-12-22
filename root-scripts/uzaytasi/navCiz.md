# uzaytasi.js — navCiz() (satır 1716)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function navCiz(B)
{
    var y = 36;

    for (var i = 0; i < NAV.length; i++)
    {
        var aktif = B.tab === NAV[i][0];

        if (aktif)
        {
            B.g.rect(4, y, SB - 8, 20, argb(C_SECILI, 255));
            B.g.rect(4, y, 2, 20, argb(C_MAVI, 255));
        }

        var b = dugme(B, NAV[i][1], "nav_" + NAV[i][0], 8, y, SB - 14, 20);

        b.noBackground();
        b.color(aktif ? C_MAVI : C_YAZI);

        y += 24;
    }

    tesseractCiz(B, SB / 2, H - 76, 15);
    etiket(B, "§b" + Math.floor(enerjiOku(B.p)) + "§8%", 30, H - 44, 40, C_YAZI).labelAnchor(0.5, 0.5);
}
```
