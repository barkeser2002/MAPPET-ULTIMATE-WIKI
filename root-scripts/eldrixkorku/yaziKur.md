# eldrixkorku.js — yaziKur() (satır 3037)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function yaziKur(ui, yz, d, x, w)
{
    etiket(ui, null, uiMetin(yz.e), x, yz.y, w, 9, 0xA9A0C8);

    var bw = yz.lib ? w - 30 : (yz.picker ? w - 54 : w);
    var tb = ui.textbox(String(d[yz.k] === undefined ? "" : d[yz.k]), 300).id("y_" + yz.k);

    tb.updateDelay(100);
    yer(tb, x, yz.y + 10, bw, CH);

    if (yz.picker)
    {
        // Blockbuster morph secici: tikla / sag tikla -> morph secme ekrani (Blockbuster sekmesi)
        // NOT: ui.morph(null) NullPointerException verir; bos iken yer tutucu morph kullanilir
        try
        {
            var pn = kirp(d.picker);
            var pm = pn !== "" ? morfYap(pn) : null;

            if (pm === null) pm = morfYap(PICKER_BOS_NBT);

            if (pm !== null)
            {
                var mc = ui.morph(pm, true).id("mp_picker");

                yer(mc, x + bw + 2, yz.y + 10, 32, CH);
                mc.tooltip("Tıkla: Blockbuster morph seç. Seçilen morph klon olur.", 0);

                var mt = dugme(ui, "mp_temizle", "x", x + bw + 36, yz.y + 10, 18, CH, 0xFF2B1A47);

                mt.tooltip("Seçilen morph'u sil", 0);
            }
        }
        catch (ep) {}
    }

    if (yz.lib)
    {
        var lb = dugme(ui, "lib_" + yz.k, "▼", x + w - 28, yz.y + 10, 28, CH, 0xFF2B1A47);

        lb.tooltip("Skin kütüphanesinden sıradakini seç (boş, @hedef, @ben, kayıtlılar)", 0);
    }
}
```
