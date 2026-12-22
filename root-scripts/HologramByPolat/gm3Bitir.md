# HologramByPolat.js — gm3Bitir() (satır 165)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Süre doldu: eski oyun moduna dön
function gm3Bitir(c)
{
    var oyuncu = c.getServer().getPlayer(String(c.getValue("gmAd")));

    if (oyuncu === null || oyuncu === undefined) return;

    var st = oyuncu.getStates();

    // Bu arada yeniden oluşturulduysa bu sayaç iptal, yenisi bitirecek
    if (Number(c.getValue("gmTok")) !== Number(st.getNumber(K_GM3_TOK))) return;
    if (Number(st.getNumber(K_GM3_AKTIF)) !== 1) return;

    oyuncu.setGameMode(Number(st.getNumber(K_ESKI_MOD)));
    st.setNumber(K_GM3_AKTIF, 0);
}
```
