# athenastore.js — magazaAc() (satır 594)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](magazaAc-2.md) · [sonraki](magazaAc-4.md)

```javascript
    // sayfalama
    if (sayfaSay > 1)
    {
        var onc = dugme(ui, "pgPrev", "◄", 10, 194, 34, 14, argb(0xFF, 0x16203D));
        var snr = dugme(ui, "pgNext", "►", 128, 194, 34, 14, argb(0xFF, 0x16203D));

        onc.enabled(sayfa > 0);
        snr.enabled(sayfa < sayfaSay - 1);
        etiket(ui, null, S + "7Sayfa " + (sayfa + 1) + "/" + sayfaSay, 46, 194, 80, 14, 0xFFFFFF, 0.5);
    }

    // --- Ürün görseli (veya 3D önizleme) ---
    var mm = null;

    if (sec !== null && sec.morf !== "" && Number(st.getNumber(ST_MOD)) === 1) mm = morfYap(sec.morf);

    if (sec === null)
    {
        var bos = ui.graphics();

        yer(bos, 173, 66, 140, 142);
        desenCiz(bos, BAYKUS, {
            G: argb(0x55, 0xE8B84A), D: argb(0x55, 0xB88A2A), W: argb(0x66, 0xFFFFFF), K: argb(0x66, 0x101018), B: argb(0x55, 0xF08A2E)
        }, 14, 25, 8);

        etiket(ui, null, S + "6" + S + "lATHENA STORE", 322, 70, 110, 12, 0xFFFFFF, 0);
        etiket(ui, null, S + "7Soldan bir ürün seç ya da", 322, 92, 110, 10, 0xFFFFFF, 0);
        etiket(ui, null, S + "7sekmelerden gezin.", 322, 103, 110, 10, 0xFFFFFF, 0);
    }
    else
    {
        if (mm !== null)
        {
            var pv = ui.morph(mm);

            pv.position(0, 0.9, 0).rotation(-5, 24).distance(3.4).fov(40);
            yer(pv, 173, 66, 140, 142);
        }
        else
        {
            var gg = ui.graphics();
            var gor = GORSELLER[sec.id];

            yer(gg, 173, 66, 140, 142);
```
