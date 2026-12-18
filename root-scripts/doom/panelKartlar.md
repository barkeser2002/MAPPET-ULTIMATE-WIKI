# doom.js — panelKartlar() (satır 5589)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelKartlar(g, r)
{
    if (!g) return;

    g.removeAll();

    for (var i = 0; i < CUBUK.length; i++)
    {
        var y = cubukBilgi(CUBUK[i]);
        var x = PANEL.kartX + (i % 2) * (PANEL.kartW + 4);
        var yy = PANEL.kartY + Math.floor(i / 2) * PANEL.kartAra;
        var w = PANEL.kartW, h = PANEL.kartH;
        var secili = r.secili === i;
        var kutu = y.tur === "T" ? 0xff14506e : (y.tur === "M" ? 0xff14693a : 0xff6e5a14);

        g.rect(x, yy, w, h, secili ? 0xff1a5a38 : 0xff0c2418);

        if (secili)
        {
            g.rect(x, yy, w, 1, 0xff2bff88);
            g.rect(x, yy + h - 1, w, 1, 0xff2bff88);
            g.rect(x, yy, 1, h, 0xff2bff88);
            g.rect(x + w - 1, yy, 1, h, 0xff2bff88);
        }

        // Ikon (doku kutuphanesinden; resim yoksa enerji renginde kutu gorunur), yaninda tus etiketi
        g.rect(x + 2, yy + 2, 14, 14, kutu);
        g.image(doku("ikon_" + y.id + ".png"), x + 2, yy + 2, 14, 14, 14, 14);

        if (y.harf)
        {
            g.rect(x + 19, yy + 3, 12, 12, 0xff000000);
            g.text("\u00a7l" + y.harf, x + 25, yy + 5, 0xffffff, 0.5, 0);
            g.text(y.ad, x + 35, yy + 5, 0xffffff);
        }
        else
        {
            g.text(y.ad, x + 21, yy + 5, 0xffffff);
        }

        g.text(turRenk(y.tur) + y.bedel, x + w - 5, yy + 5, 0xffffff, 1, 0);
    }
}
```
