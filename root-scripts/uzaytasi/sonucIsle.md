# uzaytasi.js — sonucIsle() (satır 2146)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yetenek sonucunu panele yansıtır; başarılıysa (ayara göre) paneli kapatır
function sonucIsle(c, p, s)
{
    if (!s.ok) return hata(s.mesaj);

    if (ayarSayi(p, "uz_kapat", 1) === 1)
    {
        p.closeUI();
        bildir(p, s.mesaj);

        return "KAPAT";
    }

    return basari(s.mesaj);
}
```
