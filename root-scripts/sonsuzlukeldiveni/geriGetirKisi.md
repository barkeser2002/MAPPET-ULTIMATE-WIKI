# sonsuzlukeldiveni.js — geriGetirKisi() (satır 1063)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriGetirKisi(c, lad)
{
    var kayit = tozKayitlari(c);
    var k = kayit[lad];

    if (!k) return false;

    var h = null;

    try { h = c.getServer().getPlayer(k.n); } catch (err) { h = null; }

    if (h === null || h === undefined)
    {
        // \u00e7evrimd\u0131\u015f\u0131: girince geri d\u00f6ner
        ST(c).setNumber("ts.gb." + lad, 1);

        return true;
    }

    geriDon(c, h, k);
    delete kayit[lad];
    dset(c, "ts.dust", kayit);

    return true;
}
```
