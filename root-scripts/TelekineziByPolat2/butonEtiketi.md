# TelekineziByPolat2.js — butonEtiketi() (satır 471)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Buton uzerindeki yazi: HER ZAMAN beyaz, koyu yari saydam zemin uzerinde (renk degisse de siyaha donmez)
function butonEtiketi(ui, metin, x, y, w, h, yaziRengi)
{
    var l = ortala(ui.label(metin), x, y, w, h);

    l.labelAnchor(0.5, 0.5);

    if (yaziRengi === undefined)
    {
        // Varsayilan: beyaz yazi, koyu zemin
        l.color(0xffffff);
        l.background(0x99000000);

        return l;
    }

    // Yazi, secilen rengin kendisi. Okunsun diye zemin zit renkte: koyu renkte acik zemin, acik renkte koyu zemin
    var r = (yaziRengi >> 16) & 255;
    var g = (yaziRengi >> 8) & 255;
    var b = yaziRengi & 255;
    var parlaklik = 0.299 * r + 0.587 * g + 0.114 * b;

    l.color(0xff000000 | yaziRengi);
    l.background(parlaklik > 150 ? 0xcc000000 : 0xccffffff);

    return l;
}
```
