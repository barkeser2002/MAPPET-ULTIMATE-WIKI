# HologramByPolat.js — ayarEkraniAc() (satır 200)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ayarEkraniAc.md)

```javascript
    // Durum satırı (yeşil/kırmızı)
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 76).wh(240, 14).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var kaydet = ui.button("Kaydet").id("kaydet");
    kaydet.rxy(0.5, 0.5).rx(0.5, -58).ry(0.5, 98).wh(114, 20).anchor(0.5, 0.5);

    var olustur = ui.button("Kaydet ve Oluştur").id("olustur");
    olustur.rxy(0.5, 0.5).rx(0.5, 58).ry(0.5, 98).wh(114, 20).anchor(0.5, 0.5);

    var sifirla = ui.button("Varsayılana Dön").id("varsayilan");
    sifirla.rxy(0.5, 0.5).rx(0.5, -58).ry(0.5, 122).wh(114, 20).anchor(0.5, 0.5);

    var kapat = ui.button("Kapat").id("kapat");
    kapat.rxy(0.5, 0.5).rx(0.5, 58).ry(0.5, 122).wh(114, 20).anchor(0.5, 0.5);

    oyuncu.openUI(ui, true);
}
```
