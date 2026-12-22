# kilik.js — kartYazi() (satır 331)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kart icindeki yazi/buton yerlestirme
function kartYazi(ui, ad, cevrimici, x, y)
{
    var etk = ui.label((cevrimici ? "● " : "○ ") + ad);

    yer(etk, x + 4, y + 4, KART_W - 8, 12);
    etk.color(cevrimici ? 0x7CFFB0 : 0xB9B0DD);
    etk.labelAnchor(0.5, 0.5);
}
```
