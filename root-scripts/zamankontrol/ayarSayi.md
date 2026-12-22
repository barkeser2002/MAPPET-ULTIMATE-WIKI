# zamankontrol.js — ayarSayi() (satır 203)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- oyuncu ayarları (kalıcı, oyuncu state'inde) ----
function ayarSayi(p, k, varsayilan)
{
    var d = p.getStates();

    return d.has(k) ? Number(d.getNumber(k)) : varsayilan;
}
```
