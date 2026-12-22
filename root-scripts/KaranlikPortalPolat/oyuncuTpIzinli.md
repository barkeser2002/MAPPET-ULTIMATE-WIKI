# KaranlikPortalPolat.js — oyuncuTpIzinli() (satır 661)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bu kişi oyuncuya ışınlanabilir mi?
function oyuncuTpIzinli(c, p)
{
    if (OYUNCU_TP_YETKI === "herkes") return true;

    return tpYetkisiVar(c, p);   // sahip + yetki verilenler
}
```
