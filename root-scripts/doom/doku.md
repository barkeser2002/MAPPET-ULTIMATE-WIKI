# doom.js — doku() (satır 1001)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Doku kutuphanesindeki adres (mp.tex:doom/...). Eski Mappet'te mappet.texture yoktur.
function doku(ad)
{
    var id = CFG.doku + ad;

    try { return String(mappet.texture(id)); } catch (err) { return "mp.tex:" + id; }
}
```
