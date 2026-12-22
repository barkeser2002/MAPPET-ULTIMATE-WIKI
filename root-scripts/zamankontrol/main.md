# zamankontrol.js — main() (satır 2182)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   GİRİŞ NOKTALARI
// =====================================================================
function main(c)
{
    try
    {
        var oyuncu = c.getSubject();

        if (!oyuncu || !oyuncu.isPlayer()) return;

        // Yetkisi yoksa önce şifre ekranı; doğru şifre bir kez girilince bir daha sorulmaz
        if (!yetkiliMi(c, oyuncu))
        {
            sifreEkraniAc(c, oyuncu);

            return;
        }

        if (ayarSayi(oyuncu, "zs_oto", 1) === 1 && !kayitAktifMi()) kayitBaslat(c, oyuncu);

        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
