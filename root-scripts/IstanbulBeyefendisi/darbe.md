# IstanbulBeyefendisi.js — darbe() (satır 130)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kisa sureli "darbe" (0..1): surekli dalganin sadece tepe noktalarinda yukselir (jestler icin)
function darbe(x, keskin)
{
    return Math.pow(Math.max(0, Math.sin(x)), keskin);
}
```
