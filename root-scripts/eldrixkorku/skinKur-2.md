# eldrixkorku.js — skinKur() (satır 3195)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](skinKur.md)

```javascript
    var tbd = ui.textbox(String(d.skin_deger || ""), 300).id("y_skin_deger");

    tbd.updateDelay(100);
    yer(tbd, ax + 34, 150, aw - 34, CH);

    dugme(ui, "s_kaydet", "Kütüphaneye Kaydet", ax, 168, aw, 15, 0xFF1F8F5F);

    // gösterilerde kullanılacak skin ve arkadaş adı
    etiket(ui, null, "Gösteri skini", ax, 187, 80, 9, 0xA9A0C8);
    etiket(ui, null, "Arkadaş adı", ax + 84, 187, 78, 9, 0xA9A0C8);

    var tbs = ui.textbox(String(d.show_skin || ""), 300).id("y_show_skin");

    tbs.updateDelay(100);
    yer(tbs, ax, 197, 80, CH);

    var tbk = ui.textbox(String(d.show_dost || ""), 24).id("y_show_dost");

    tbk.updateDelay(100);
    yer(tbk, ax + 84, 197, aw - 84, CH);
}
```
