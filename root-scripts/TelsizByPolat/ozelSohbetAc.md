# TelsizByPolat.js — ozelSohbetAc() (satır 444)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozelSohbetAc(c, p, partner)
{
    var benim = p.getName();
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Sohbet: " + etiket(c, partner), -112);

    sohbetKutusu(ui, sohbetYazisi(c, satirlariOku(c, ozelAnahtar(benim, partner)), benim));

    metinKutusu(ui, "mesaj", -150, 90, 220, MAKS_MESAJ_UZUNLUK);
    dugme(ui, "Gönder", "gonder", 75, 90, 75);
    dugme(ui, "Geri", "geri_ana", -150, 115, 80);

    durumKaydet(p, "ozel", partner);
    p.openUI(ui);
}
```
