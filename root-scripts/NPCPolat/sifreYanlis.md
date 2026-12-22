# NPCPolat.js — sifreYanlis() (satır 367)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yanlis denemeyi sayar; kalan hakki dondurur (0 = kilitlendi)
function sifreYanlis(c, player)
{
    var st = c.getServer().getStates();
    var id = String(player.getUniqueId());
    var n = Number(st.getNumber("bot_deneme_" + id)) + 1;

    if (n >= SIFRE_MAKS_DENEME)
    {
        st.setNumber("bot_kilit_" + id, new Date().getTime() + SIFRE_KILIT_MS);
        st.setNumber("bot_deneme_" + id, 0);

        return 0;
    }

    st.setNumber("bot_deneme_" + id, n);

    return SIFRE_MAKS_DENEME - n;
}
```
