# NPCPolat.js — sifreOzeti() (satır 312)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sifreyi tuzlar ve SIFRE_TUR kez tekrar karistirir (tahmin etmeyi yavaslatir)
function sifreOzeti(girilen)
{
    var h = sha256Hex(SIFRE_TUZ + String(girilen));

    for (var i = 0; i < SIFRE_TUR; i++)
    {
        h = sha256Hex(h + SIFRE_TUZ);
    }

    return h;
}
```
