# ResettingEllemeyinBozulur.js — gerekirseBaslat() (satır 217)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kalici kayit daha once acildiysa ve su an calismiyorsa (sunucu yeniden basladi) tekrar baslat
function gerekirseBaslat(c)
{
    var gs = c.getServer().getStates();

    if (sayi(gs, K_KALICI) === 1 && !calisiyorMu(gs)) baslat(c, true);
}
```
