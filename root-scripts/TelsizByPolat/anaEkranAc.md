# TelsizByPolat.js — anaEkranAc() (satır 362)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function anaEkranAc(c, p)
{
    var isim = p.getName();
    var ui = mappet.createUI(c, "handler").background();

    // Sol üst: Grup Oluştur
    var go = ui.button("Grup Oluştur").id("grup_olustur");

    go.rx(0, 5).ry(0, 5).wh(95, 20);

    // Sağ üst: Grup Gir (sadece bir grubu olanlarda)
    if (gruplarim(c, isim).length > 0)
    {
        var gg = ui.button("Grup Gir").id("grup_gir");

        gg.rx(1, -100).ry(0, 5).wh(95, 20);
    }

    ortaYazi(ui, anaYaziMetni(c, p), -60, "numara_yazi");

    var b = ui.button("Birine Mesaj Yaz").id("ana_yaz");

    b.rxy(0.5, 0.5).wh(160, 24).anchor(0.5);

    dugme(ui, "Sohbetlerim", "sohbetlerim", -80, 22, 160);

    // Alt: Numara gizleme + numara değiştirme
    var gz = ui.button(gizliMi(c, isim) ? "Numaramı Göster" : "Numaramı Gizle").id("gizle");

    gz.rx(0.5, -70).ry(1, -30).wh(140, 20);

    var nd = ui.button("Numarayı Değiştir").id("numara_degis");

    nd.rx(0, 5).ry(1, -30).wh(110, 20);

    p.openUI(ui);
}
```
