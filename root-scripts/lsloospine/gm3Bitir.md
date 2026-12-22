# lsloospine.js — gm3Bitir() (satır 60)

[← lsloospine.js](index.md) · [← Master](../../wiki.md)

```javascript
// Süre doldu: eski oyun moduna geri dön
function gm3Bitir(c)
{
    var hedef = c.getServer().getPlayer(String(c.getValue("ad")));

    if (hedef === null || hedef === undefined) return; // çıkış yaptıysa yapılacak bir şey yok (state kalır)

    var st = hedef.getStates();

    // Bu arada yeniden tetiklendiyse bu sayaç iptal, yenisi bitirecek
    if (Number(c.getValue("tok")) !== Number(st.getNumber(K_TOK))) return;
    if (Number(st.getNumber(K_AKTIF)) !== 1) return;

    hedef.setGameMode(Number(st.getNumber(K_ESKI_MOD)));
    st.setNumber(K_AKTIF, 0);
}
```
