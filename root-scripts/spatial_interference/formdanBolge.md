# spatial_interference.js — formdanBolge() (satır 1350)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function formdanBolge(z, v)
{
    var ad = kirp(String(v.i_ad === undefined ? z.ad : v.i_ad));

    z.ad = ad !== "" ? ad.substring(0, 24) : z.ad;
    z.aktif = v.g_aktif === true;
    z.r = sinirla(Math.round(sayi(v.t_r, z.r)), 1, 200);
    z.hx = sinirla(Math.round(sayi(v.t_hx, z.hx)), 1, 200);
    z.hy = sinirla(Math.round(sayi(v.t_hy, z.hy)), 1, 100);
    z.hz = sinirla(Math.round(sayi(v.t_hz, z.hz)), 1, 200);
    z.sid = sinirla(Math.round(sayi(v.t_sid, z.sid)), 1, 5);
    z.sik = sinirla(Math.round(sayi(v.t_sik, z.sik)), 1, 5);
    z.ekran = v.g_ekran === true;
    z.ses = v.g_ses === true;
    z.kod = v.g_kod === true;
    z.titre = v.g_titre === true;
    z.bulanti = v.g_bulanti === true;
    z.parc = v.g_parc === true;
    z.giris = String(v.i_giris === undefined ? z.giris : v.i_giris).substring(0, 28);
}
```
