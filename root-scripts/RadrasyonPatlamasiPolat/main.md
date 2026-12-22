# RadrasyonPatlamasiPolat.js — main() (satır 188)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GUI
// ---------------------------------------------------
function main(c)
{
    try
    {
        var oyuncu = c.getSubject();

        if (!oyuncu || !oyuncu.isPlayer()) return;

        if (!yetkiliMi(oyuncu))
        {
            oyuncu.send("§c[HATA] Bu scripti kullanma yetkin yok!");

            return;
        }

        guiAc(c, oyuncu, "");
    }
    catch (err) { hata(c, "main", err); }
}
```
