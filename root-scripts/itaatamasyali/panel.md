# itaatamasyali.js — panel() (satır 488)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sadece paneli acar (esyaya ayri baglamak istersen)
function panel(c)
{
    A = ayarOku(c);

    var player = c.getSubject();

    if (!yetkiliMi(player))
    {
        player.send(SS + "c[HATA] Bu scripti sadece OyuncuAdi kullanabilir!");

        return;
    }

    panelAc(c, player, { tab: "panel" });
}
```
