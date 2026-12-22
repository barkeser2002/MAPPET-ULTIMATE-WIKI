# uzaytasi.js — onKontrol() (satır 2162)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yeteneği kullanmadan önce yetki / bekleme / enerji kontrolü (hata metni ya da "")
function onKontrol(p, ab)
{
    if (!yetkiliMi(p)) return "Bu gücü kullanma yetkin yok.";

    var y = YETENEKLER[ab];
    var bk = beklemeKalan(p, ab);

    if (bk > 0) return y.ad + " bekleme: " + sureYaz(bk);

    var en = enerjiOku(p);

    if (en < y.maliyet) return "Yetersiz enerji (" + Math.floor(en) + "/" + y.maliyet + ")";

    return "";
}
```
