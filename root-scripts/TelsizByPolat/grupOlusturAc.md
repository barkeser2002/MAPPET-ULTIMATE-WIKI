# TelsizByPolat.js — grupOlusturAc() (satır 461)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupOlusturAc(c, p)
{
    sunucuDurum(c).reset("wp_taslak_" + p.getName());

    var ui = mappet.createUI(c, "handler").background();

    ortaYazi(ui, "Grup Oluştur", -112);
    ortaYazi(ui, "Grup oluşturmak istediğin kişilerin numaralarını yaz", -60);
    metinKutusu(ui, "grup_no", -60, -35, 120, 4).tooltip("Tek tek yaz, her seferinde Onayla'ya bas");
    hataYazisi(ui, -10);
    dugme(ui, "Onayla", "grup_onayla", -60, 14, 120);

    var liste = ui.text("[7Eklenenler: henüz kimse yok").id("liste");

    liste.rx(0.5, -150).ry(0.5, 42).wh(300, 30);
    liste.textAnchor(0.5);

    dugme(ui, "Grubu Oluştur", "grup_kur", -60, 80, 120);
    dugme(ui, "Geri", "geri_ana", -60, 105, 120);

    p.openUI(ui);
}
```
