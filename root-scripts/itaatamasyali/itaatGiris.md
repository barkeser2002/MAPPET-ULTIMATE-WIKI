# itaatamasyali.js — itaatGiris() (satır 673)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncu girisi tetikleyicisi: egik kalmis olani duzeltir
function itaatGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (Number(p.getStates().getNumber(K_AKTIF)) === 1)
        {
            temizOyuncu(c, p);

            var liste = kayitOku(c);

            delete liste[lc(p.getName())];
            kayitYaz(c, liste);
        }

        if (sayiAnahtar(kayitOku(c)) > 0) loopBaslat(c);
    }
    catch (err) {}
}
```
