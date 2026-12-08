# doom.js — panelCubuk() (satır 3612)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelCubuk(g, x, y, w, ad, deger, enCok, renk)
{
    g.text(ad, x, y, 0xffffff);
    g.text("\u00a7f" + Math.floor(deger) + " \u00a77/ " + enCok, x + w, y, 0xffffff, 1, 0);
    g.rect(x, y + 11, w, 6, 0xff10241a);

    var dolu = Math.round(w * sinirla(deger / enCok, 0, 1));

    if (dolu > 0) g.rect(x, y + 11, dolu, 6, renk);
}
```
