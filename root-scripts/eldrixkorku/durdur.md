# eldrixkorku.js — durdur() (satır 2566)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bağımsız acil durdurma: bir tuşa / komuta bağlanabilir
function durdur(c)
{
    try
    {
        durdurHepsi(c, false);
        c.getSubject().send(S + "a[Korku] " + S + "fTüm halüsinasyonlar durduruldu.");
    }
    catch (err)
    {
        hataBildir(c, "durdur", err);
    }
}
```
