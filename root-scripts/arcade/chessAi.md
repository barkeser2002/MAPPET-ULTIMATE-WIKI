# arcade.js — chessAi() (satır 4167)

[← arcade.js](index.md) · [← Master](../../wiki.md)

```javascript
// Satranc: bilgisayar hamlesi
function chessAi(c)
{
    var p = resolvePlayer(c);

    if (!p) return;

    try { Chess.aiMove(c, p); }
    catch (err) { mappet.getLogger().error("SATRANC hata: " + err); }
}
```
