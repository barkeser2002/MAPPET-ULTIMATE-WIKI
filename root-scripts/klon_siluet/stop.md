# klon_siluet.js — stop() (satır 159)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function stop(p, st)
{
    st.setNumber(ST_ON, 0);
    st.setNumber(ST_RUN, st.getNumber(ST_RUN) + 1);   // calisan eski dongu kendini oldurur
    st.setNumber(ST_ALIVE, 0);

    p.send("§8[Siluet] §7kapandi.");
    sound(p, "minecraft:block.fire.extinguish", 0.5, 1.2);
}
```
