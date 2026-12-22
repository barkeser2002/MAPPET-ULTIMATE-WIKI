# ResettingEllemeyinBozulur.js — baslat() (satır 161)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kayit calismiyorsa baslatir (ilk acilista ya da sunucu yeniden basladiktan sonra)
function baslat(c, otomatik)
{
    var gs = c.getServer().getStates();

    if (calisiyorMu(gs)) return false;

    var kimlik = sayi(gs, K_KIMLIK) + 1;

    gs.setNumber(K_AKTIF, 1);
    gs.setNumber(K_KIMLIK, kimlik);
    gs.setNumber(K_NABIZ, Date.now());
    gs.setNumber(K_KALICI, 1);

    if (otomatik === true) gs.setNumber(K_HABER, 1);   // sahip online olunca "yeniden basladi" haberi gider

    herkesiTemizle(c);   // temiz baslangic (eski artiklari siler)

    dongu(c, kimlik);

    return true;
}
```
