# athenastore.js — magazaAc() (satır 594)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](magazaAc-4.md)

```javascript
    d1.tooltip("Önceki ürün", 0);
    d2.tooltip("Sonraki ürün", 0);
    d1.enabled(liste.length > 1);
    d2.enabled(liste.length > 1);

    var fv = sec !== null && favMi(p, sec.id);
    var db = dugme(ui, "fav", fv ? S + "e★ Favoride" : S + "7★ Favori", 62, 240, 84, 20, fv ? argb(0xFF, 0x7A5C14) : argb(0xFF, 0x16203D));

    db.tooltip("Favorilere ekle / çıkar", 0);
    db.enabled(sec !== null);

    if (sec !== null && sec.morf !== "")
    {
        var d3 = dugme(ui, "m3d", mm !== null ? S + "bResim" : S + "b3D Önizleme", 150, 240, 80, 20, argb(0xFF, 0x14405A));

        d3.tooltip("Görsel ile 3D önizleme arasında geç", 0);
    }

    if (TALEP_AKTIF)
    {
        var d4 = dugme(ui, "talep", S + "a" + TALEP_BUTONU, 236, 240, 144, 20, argb(0xFF, 0x1F6B3F));

        d4.tooltip("Bu ürünün fiyatını sormak için satıcıya haber verir", 0);
        d4.enabled(sec !== null);
    }

    dugme(ui, "kapat", S + "7Kapat", 384, 240, 48, 20, argb(0xFF, 0x3A3A4A));

    p.openUI(ui);
}
```
