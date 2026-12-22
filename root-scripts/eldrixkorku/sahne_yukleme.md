# eldrixkorku.js — sahne_yukleme() (satır 2220)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Arazi yükleniyor: çubuk dolar ama bir türlü bitmez (lag yanılsaması)
function sahne_yukleme(ui, i, n, tohum, metin)
{
    var p = Math.min(0.97, (i + 1) / Math.max(2, n * 0.55));

    tamGrafik(ui).gradient(argb(0xFF, 0x4A3524), argb(0xFF, 0x2A1D12));

    ortaEtiket(ui, T("Arazi yükleniyor...", "Loading terrain..."), -14, 0xFFFFFF, 300);

    var g = ui.graphics();

    g.rx(0.5).ry(0.5, 6).wh(204, 8).anchor(0.5, 0.5);
    g.rect(0, 0, 204, 8, argb(0xFF, 0x000000));
    g.rect(1, 1, Math.round(202 * p), 6, argb(0xFF, 0x8BE04A));
}
```
