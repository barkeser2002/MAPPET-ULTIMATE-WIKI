# PolatCiftPortal.js — hiziSifirla() (satır 728)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun hızını sıfırlar (hasarın geri tepmesi ya da önceki hareket onu savurmasın)
function hiziSifirla(q)
{
    try
    {
        var ent = q.getMinecraftEntity();

        ent.field_70159_w = 0;      // motionX
        ent.field_70181_x = 0;      // motionY
        ent.field_70179_y = 0;      // motionZ
        ent.field_70133_I = true;   // velocityChanged: oyuncuya yeni hızı gönder
    }
    catch (err) {}
}
```
