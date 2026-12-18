# doom.js — esya() (satır 2602)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// /mp script exec @p doom esya  ->  oyuncuya Doom Cekirdegi verir
function esya(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    if (!yetkili(p))
    {
        p.send(CFG.onek + "\u00a7cBu gucu kullanma yetkin yok.");

        return;
    }

    try
    {
        p.giveItem(mappet.createItemNBT(cekirdekNbt()), true, true);
        p.send(CFG.onek + "Doom Cekirdegi verildi: sag tik ile modu ac.");
    }
    catch (err) { hataYaz("esya", err); }
}
```
