# NPCPolat.js — kitVarMi() (satır 2098)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function kitVarMi(kit)
{
    for (var i = 0; i < SLOTLAR.length; i++)
    {
        if (kit[SLOTLAR[i].id].length > 0) return true;
    }

    return false;
}
```
