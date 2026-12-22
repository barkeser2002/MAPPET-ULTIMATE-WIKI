# lsloospine.js — gm3Baslat() (satır 38)

[← lsloospine.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedefi GM3 yapar ve süre sonunda eski moduna döndürecek sayacı başlatır
function gm3Baslat(c, hedef)
{
    var st = hedef.getStates();

    // Zaten sayaç çalışıyorsa EN BAŞTAKİ modu koru (GM3'ü "eski mod" sanma)
    if (Number(st.getNumber(K_AKTIF)) !== 1)
    {
        st.setNumber(K_ESKI_MOD, Number(hedef.getGameMode()));
        st.setNumber(K_AKTIF, 1);
    }

    var tok = Number(st.getNumber(K_TOK)) + 1;

    st.setNumber(K_TOK, tok);
    hedef.setGameMode(3);

    c.setValue("ad", String(hedef.getName()));
    c.setValue("tok", tok);
    c.scheduleScript("gm3Bitir", Math.round(GM3_SURE_SN * 20));
}
```
