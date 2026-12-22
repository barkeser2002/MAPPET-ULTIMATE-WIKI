# EnventerCalByPolat.js — slotKonum() (satır 28)

[← EnventerCalByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Slot index -> ekranda konum (piksel, ekran ortasına göre) ---
function slotKonum(i)
{
    var sutun, satir, ekY;

    if (i >= 9 && i <= 35)        // ana envanter (3 satır)
    {
        sutun = (i - 9) % 9;
        satir = Math.floor((i - 9) / 9);
        ekY = IZGARA_Y + satir * SLOT_ARALIK;
    }
    else if (i >= 0 && i <= 8)    // hotbar (altında küçük boşlukla)
    {
        sutun = i;
        ekY = IZGARA_Y + 3 * SLOT_ARALIK + 8;
    }
    else                          // zırh + off-hand (36 ve üstü)
    {
        sutun = i - 36;
        ekY = IZGARA_Y + 4 * SLOT_ARALIK + 16;
    }

    return { x: IZGARA_X + sutun * SLOT_ARALIK, y: ekY };
}
```
