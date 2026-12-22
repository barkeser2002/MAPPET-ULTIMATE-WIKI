# RuhDegistirmePolat.js — takasGiris() (satır 543)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncu girişi tetikleyicisi: takas sırasında çıkıp kilitli kalan hızları sıfırlar
function takasGiris(c)
{
    try
    {
        var p = c.getSubject();

        if (!oyuncuMu(p)) return;

        var uuid = String(p.getUniqueId());
        var sg = c.getServer().getStates();

        if (Number(sg.getNumber("tk_kilit_" + uuid)) === 1 && !mesgulMu(c, uuid)) kilitAc(c, p);
    }
    catch (err) { hataGoster(c, "giris", err); }
}
```
