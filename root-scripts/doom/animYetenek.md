# doom.js — animYetenek() (satır 2133)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yetenek kullanimi bir sey degistirdiyse (bekleme basladi ya da acilip kapandi) animasyonunu oynatir
function animYetenek(p, r, id, cdOnce, aktifOnce)
{
    if (!CFG.morphAnim) return;

    var cd = r.cd[id], aktif = yetAktif(r, id);

    if (cd === cdOnce && aktif === aktifOnce) return;

    // Acilip kapanan yetenekler animDurus uzerinden oynar; kapanirken "_bit" animasyonu gelir
    if (aktif && !aktifOnce && animDurus(r)) return;
    if (!aktif && aktifOnce) return;

    if (ANIM[id]) animOynat(p, r, id);
}
```
