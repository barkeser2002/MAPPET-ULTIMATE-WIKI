# TelsizByPolat.js — numaraEkraniAc() (satır 345)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function numaraEkraniAc(c, p)
{
    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Kendi Numaranızı Oluşturun", -50);
    metinKutusu(ui, "numara", -60, -20, 120, 4).tooltip("4 haneli bir numara yazın");
    hataYazisi(ui, 5);
    dugme(ui, "Onayla", "numara_ok", -60, 30, 120);

    p.openUI(ui);
}
```
