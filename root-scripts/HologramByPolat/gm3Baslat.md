# HologramByPolat.js — gm3Baslat() (satır 143)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncuyu GM3 yapar, süre sonunda eski moduna döndürecek sayacı başlatır
function gm3Baslat(c, oyuncu, sureSn)
{
    var st = oyuncu.getStates();

    // Sayaç zaten çalışıyorsa EN BAŞTAKİ modu koru (GM3'ü "eski mod" sanma)
    if (Number(st.getNumber(K_GM3_AKTIF)) !== 1)
    {
        st.setNumber(K_ESKI_MOD, Number(oyuncu.getGameMode()));
        st.setNumber(K_GM3_AKTIF, 1);
    }

    var tok = Number(st.getNumber(K_GM3_TOK)) + 1;

    st.setNumber(K_GM3_TOK, tok);
    oyuncu.setGameMode(3);

    c.setValue("gmAd", String(oyuncu.getName()));
    c.setValue("gmTok", tok);
    c.scheduleScript("gm3Bitir", Math.round(sureSn * 20));
}
```
