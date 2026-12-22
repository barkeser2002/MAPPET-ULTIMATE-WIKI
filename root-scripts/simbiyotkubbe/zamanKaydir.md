# simbiyotkubbe.js — zamanKaydir() (satır 405)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- zaman s\u00fcpr\u00fcrme yard\u0131mc\u0131s\u0131: ileri y\u00f6nde from'dan to'ya k (0..1) oran\u0131nda
function zamanKaydir(ws, from, to, k)
{
    var delta = (((to - from) % 24000) + 24000) % 24000;
    var t = Math.floor(from + delta * clamp(k, 0, 1));

    for (var dim in ws)
    {
        if (ws.hasOwnProperty(dim)) { try { ws[dim].setTime(t); } catch (err) { } }
    }
}
```
