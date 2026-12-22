# lokipaket.js — pozUret() (satır 694)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozUret(durum, d)
{
    if (durum === "yuru") return poz_yuru(d);
    if (durum === "kosu") return poz_kosu(d);
    if (durum === "ucus") return poz_ucus(d);
    if (durum === "hover") return poz_hover(d);
    if (durum === "yavasucus") return poz_yavasucus(d);
    if (durum === "inis") return poz_inis(d, sinirla(1 - d.inisKalan / INIS_TICK, 0, 1));
    if (durum === "selam") return poz_selam(d, sinirla(1 - d.selamKalan / SELAM_TICK, 0, 1));

    return poz_bekle(d);
}
```
