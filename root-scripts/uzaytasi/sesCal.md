# uzaytasi.js — sesCal() (satır 304)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(w, p, olay, x, y, z, ses, ton)
{
    if (ayarSayi(p, "uz_ses_kapali", 0) === 1) return;

    try { w.playSound(olay, x, y, z, ses, ton); } catch (err) {}
}
```
