# TelsizByPolat.js — sohbetListesineEkle() (satır 177)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sohbetlerim listesinde ilgili kişiyi en başa al
function sohbetListesineEkle(c, sahip, partner)
{
    var anahtar = "wp_sohbetlerim_" + sahip;
    var liste = csvOku(c, anahtar);
    var yeni = [partner];

    for (var i = 0; i < liste.length; i++)
    {
        if (liste[i] !== partner)
        {
            yeni.push(liste[i]);
        }
    }

    csvYaz(c, anahtar, yeni.slice(0, MAKS_SOHBET_LISTESI));
}
```
