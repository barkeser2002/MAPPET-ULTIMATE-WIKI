# HologramByPolat.js — ayarOku() (satır 62)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kayıtlı ayarları okur (kayıt yoksa varsayılanı verir)
function ayarOku(oyuncu)
{
    var st = oyuncu.getStates();

    return {
        sure: st.has(K_SURE) ? st.getNumber(K_SURE) : VARSAYILAN_SURE,
        y: st.has(K_Y) ? st.getNumber(K_Y) : VARSAYILAN_Y,
        ileri: st.has(K_ILERI) ? st.getNumber(K_ILERI) : VARSAYILAN_ILERI,
        menzil: st.has(K_MENZIL) ? st.getNumber(K_MENZIL) : VARSAYILAN_MENZIL,
        sadeceBen: st.has(K_SADECE) ? st.getNumber(K_SADECE) === 1 : VARSAYILAN_SADECE_BEN,
        kendiSkin: st.has(K_SKIN) ? st.getNumber(K_SKIN) === 1 : VARSAYILAN_KENDI_SKIN,
        kafa: st.has(K_KAFA) ? st.getNumber(K_KAFA) === 1 : VARSAYILAN_KAFA,
        gm3: st.has(K_GM3) ? st.getNumber(K_GM3) === 1 : VARSAYILAN_GM3
    };
}
```
