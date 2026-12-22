# uzaytasi.js — ayarSayi() (satır 136)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- oyuncu ayarları (kalıcı) ----
function ayarSayi(p, k, varsayilan)
{
    var d = p.getStates();

    return d.has(k) ? Number(d.getNumber(k)) : varsayilan;
}
```
