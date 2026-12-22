# amasyalisakinelleme.js — handleMenuInner() (satır 286)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handleMenuInner.md)

```javascript
    // Ayarlar: anahtarlar
    var map = { tgAssist: "ye_s_assist", tgBeam: "ye_s_beam", tgFx: "ye_s_fx", tgEyes: "ye_s_eyes" };

    if (map[last] !== undefined) {
        var key = map[last];
        var cur = st.has(key) ? Number(st.getNumber(key)) : 1;

        st.setNumber(key, cur === 1 ? 0 : 1);
        openMenu(c);
    }
}
```
