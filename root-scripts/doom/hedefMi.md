# doom.js — hedefMi() (satır 1315)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu varliga hasar verilebilir mi
function hedefMi(p, r, e)
{
    try
    {
        if (!e || !e.isLivingBase() || e.isSame(p)) return false;
        if (Number(e.getHp()) <= 0) return false;
        if (botMu(r, e)) return false;

        if (e.isPlayer())
        {
            if (!CFG.oyuncuyaHasar) return false;

            var gm = Number(e.getGameMode());

            if (gm === 1 || gm === 3) return false;
        }

        return true;
    }
    catch (err) { return false; }
}
```
