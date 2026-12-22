# TelekineziByPolat.js — hedefiSerbestBirak() (satır 297)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefiSerbestBirak(hedef)
{
    if (!hedef)
    {
        return;
    }

    try
    {
        hedef.setNoGravity(false);
    }
    catch (e)
    {
    }

    // Serbest birakma parlamasi
    birakmaEfekti(hedef);
}
```
