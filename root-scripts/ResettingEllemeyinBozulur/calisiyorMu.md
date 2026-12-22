# ResettingEllemeyinBozulur.js — calisiyorMu() (satır 155)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  KAYIT AÇ  (SADECE SAHIP, bir kez; KAPATMA YOK)
// ---------------------------------------------------
function calisiyorMu(gs)
{
    return sayi(gs, K_AKTIF) === 1 && (Date.now() - sayi(gs, K_NABIZ)) < NABIZ_ASIMI_MS;
}
```
