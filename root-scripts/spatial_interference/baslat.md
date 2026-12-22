# spatial_interference.js — baslat() (satır 1809)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// "Oyuncu girişi" tetikleyicisine bağla: sistemi (döngüyü) ayakta tutar
function baslat(c)
{
    try { ensureLoop(c); }
    catch (err) { hataBildir(c, "baslat", err); }
}
```
