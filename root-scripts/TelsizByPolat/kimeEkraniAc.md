# TelsizByPolat.js — kimeEkraniAc() (satır 400)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function kimeEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Kime Yazmak İstiyorsun?", -50);
    metinKutusu(ui, "hedef", -60, -20, 120, 4).tooltip("Karşı tarafın 4 haneli numarası");
    hataYazisi(ui, 5);
    dugme(ui, "Devam", "kime_ok", -60, 30, 120);
    dugme(ui, "Geri", "geri_ana", -60, 55, 120);

    p.openUI(ui);
}
```
