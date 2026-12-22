# uzaytasi.js — hedefBaslat() (satır 2179)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Panel kapanır, birkaç saniye sonra nişan alınan yere uygulanır
function hedefBaslat(c, p, ab, arg)
{
    var e = onKontrol(p, ab);

    if (e !== "") return hata(e);

    p.closeUI();
    jYaz(p, "uz_hedef", { ab: ab, arg: arg === undefined ? null : arg, kalan: HEDEF_SN - 1 });
    bildir(p, YETENEKLER[ab].ad + ": " + HEDEF_SN + " saniye içinde hedefe bak!");
    c.scheduleScript("uzGeriSayim", 20);

    return "KAPAT";
}
```
