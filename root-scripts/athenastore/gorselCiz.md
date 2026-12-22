# athenastore.js — gorselCiz() (satır 315)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// img: {w, h, p: [hex...], d: "..."}  hucre: bir görsel pikselinin ekran boyutu
function gorselCiz(g, img, ox, oy, hucre)
{
    var pal = [];
    var i;

    for (i = 0; i < img.p.length; i++) pal.push(renkInt(img.p[i]));

    var d = img.d, x = 0, y = 0, w = img.w;

    for (i = 0; i < d.length; i += 2)
    {
        var ci = PAL_KAR.indexOf(d.charAt(i));
        var n = LEN_KAR.indexOf(d.charAt(i + 1)) + 1;

        g.rect(ox + x * hucre, oy + y * hucre, n * hucre, hucre, pal[ci]);
        x += n;

        if (x >= w)
        {
            x = 0;
            y++;
        }
    }
}
```
