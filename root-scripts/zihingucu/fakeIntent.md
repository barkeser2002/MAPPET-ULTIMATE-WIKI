# zihingucu.js — fakeIntent() (satır 719)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
// yanilsama kalkani: sahte (ama makul) niyet
function fakeIntent(Z, real, age)
{
    if (!Z.fakeId || age > (Z.fakeUntil || 0))
    {
        var ids = ["kacis", "bekle", "izle", "dusun", "pusu", "yan", "zipla"], pick = real.id;

        while (pick === real.id) pick = ids[Math.floor(Math.random() * ids.length)];

        Z.fakeId = pick;
        Z.fakeUntil = age + 60;
    }

    return mkIntent(Z.fakeId, false);
}
```
