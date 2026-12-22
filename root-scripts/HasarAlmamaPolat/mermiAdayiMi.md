# HasarAlmamaPolat.js — mermiAdayiMi() (satır 287)

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu varlık mermi olabilir mi? (canlı değil, eşya değil, araç/düşen blok vb. değil)
function mermiAdayiMi(e)
{
    if (e.isLivingBase() || e.isItem())
    {
        return false;
    }

    var id = "";

    try { id = String(e.getEntityId()).toLowerCase(); } catch (err) {}

    for (var i = 0; i < MERMI_YOK_SAY.length; i++)
    {
        if (id.indexOf(MERMI_YOK_SAY[i]) >= 0)
        {
            return false;
        }
    }

    return true;
}
```
