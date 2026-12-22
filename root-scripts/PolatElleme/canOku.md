# PolatElleme.js — canOku() (satır 38)

[← PolatElleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun anlık canı / en yüksek canı (Mappet'te yok, oyunun kendi fonksiyonlarıyla)
function canOku(p)
{
    try { return Number(p.getMinecraftEntity().func_110143_aS()); } catch (e) { return -1; }
}
```
