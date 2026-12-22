# DwayneItem.js — slotKoy() (satır 228)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ENVANTER PANELİ
//  Oyuncu envanteri (41 slot): 0-8 hotbar, 9-35 ana envanter, 36-39 zırh (bot, pantolon,
//  göğüslük, kask), 40 sol el. Panel Minecraft'taki gibi dizilir.
// ---------------------------------------------------
function slotKoy(ui, stack, idx, x, y)
{
    // Görsel: eşyayı gösteren slot (tıklanmaz, sadece görüntü)
    var gorsel = stack ? ui.item(stack) : ui.item();

    gorsel.enabled(false);
    gorsel.rx(0.5, x).ry(0.5, y).wh(SLOT_BOYUT, SLOT_BOYUT);

    // Üstüne görünmez tıklama alanı: hangi slot seçildi bilinsin + üzerine gelince eşya adı
    var tik = ui.click().id("s_" + idx);

    tik.rx(0.5, x).ry(0.5, y).wh(SLOT_BOYUT, SLOT_BOYUT);

    if (stack)
    {
        tik.tooltip(esyaAdi(stack), 0);
    }
}
```
