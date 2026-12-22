# HologramByPolat.js — ayarYaz() (satır 78)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayarYaz(oyuncu, a)
{
    var st = oyuncu.getStates();

    st.setNumber(K_SURE, a.sure);
    st.setNumber(K_Y, a.y);
    st.setNumber(K_ILERI, a.ileri);
    st.setNumber(K_MENZIL, a.menzil);
    st.setNumber(K_SADECE, a.sadeceBen ? 1 : 0);
    st.setNumber(K_SKIN, a.kendiSkin ? 1 : 0);
    st.setNumber(K_KAFA, a.kafa ? 1 : 0);
    st.setNumber(K_GM3, a.gm3 ? 1 : 0);
}
```
