# spatial_interference.js — bolgedenForm() (satır 1328)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  YÖNETİM PANELİ - form <-> bölge
// ---------------------------------------------------
function bolgedenForm(z, nav)
{
    var v = nav.v;

    v._z = z.id;
    v.i_ad = z.ad;
    v.g_aktif = z.aktif === true;
    v.t_r = z.r;
    v.t_hx = z.hx;
    v.t_hy = z.hy;
    v.t_hz = z.hz;
    v.t_sid = z.sid;
    v.t_sik = z.sik;
    v.g_ekran = z.ekran === true;
    v.g_ses = z.ses === true;
    v.g_kod = z.kod === true;
    v.g_titre = z.titre === true;
    v.g_bulanti = z.bulanti === true;
    v.g_parc = z.parc === true;
    v.i_giris = z.giris;
}
```
