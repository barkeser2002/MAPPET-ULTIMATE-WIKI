# IstanbulBeyefendisi.js — pozUret() (satır 771)

[← IstanbulBeyefendisi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pozUret(durum, d)
{
    if (durum === "yuru") return poz_yuru(d);
    if (durum === "kosu") return poz_kosu(d);
    if (durum === "egil") return poz_egil(d);
    if (durum === "egil_yuru") return poz_egil_yuru(d);
    if (durum === "hover") return poz_hover(d);
    if (durum === "ucus") return poz_ucus(d);
    if (durum === "hizli") return poz_hizli(d);
    if (durum === "yukselis") return poz_yukselis(d);
    if (durum === "dalis") return poz_dalis(d);
    if (durum === "kalkis") return poz_kalkis(d, sinirla(d.ucusSure / KALKIS_TICK, 0, 1));
    if (durum === "slam") return poz_slam(d, sinirla(1 - d.slamKalan / SLAM_TICK, 0, 1));
    if (durum === "inis") return poz_inis(d, sinirla(1 - d.inisKalan / INIS_TICK, 0, 1));
    if (durum === "ziplama") return poz_ziplama(d);
    if (durum === "dusme") return poz_dusme(d);
    if (durum === "yuz") return poz_yuz(d);

    return poz_bekle(d);
}
```
