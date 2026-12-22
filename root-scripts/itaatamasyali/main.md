# itaatamasyali.js — main() (satır 461)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANA GIRIS
// ---------------------------------------------------
function main(c)
{
    A = ayarOku(c);

    var player = c.getSubject();

    if (!yetkiliMi(player))
    {
        player.send(SS + "c[HATA] Bu scripti sadece OyuncuAdi kullanabilir!");

        return;
    }

    // SHIFT ile paneli ac
    if (SHIFT_PANEL && sneaking(player))
    {
        panelAc(c, player, { tab: "panel" });

        return;
    }

    var r = bakilaniDegistir(c, player);

    if (r.hata && r.hata.length > 0) player.send(SS + "c" + r.hata);
}
```
