# HasarAlmamaPolat.js — korumaVer() (satır 219)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kısa süre hasar almamayı sağlar (Direnç): saldıran sana vuramaz, sen vurmaya devam edersin.
// Direnç sadece SANA gelen hasarı keser; senin verdiğin hasarı etkilemez.
function korumaVer(p)
{
    try
    {
        p.applyPotion(mappet.getPotion("resistance"), KORUMA_SURE_TICK, KORUMA_SEVIYE, false);

        if (DEBUG)
        {
            p.send("§8[arka] " + KORUMA_SURE_TICK + " tick hasar koruması verildi");
        }
    }
    catch (err)
    {
        hataYaz("koruma", err);
    }
}
```
