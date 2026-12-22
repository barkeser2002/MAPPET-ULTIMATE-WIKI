# zihintasi.js — dongu() (satır 779)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dongu.md)

```javascript
    // enerji
    var e = num(st, "zt_e", AYAR.enerjiMax) + (AYAR.yenilenmeSn - gider) * dt;

    e = clamp(e, 0, AYAR.enerjiMax);
    st.setNumber("zt_e", e);
    st.setNumber("zt_et", now);

    if (e <= 0)
    {
        hepsiniBirak(c, p, true);
        st.setNumber("zt_sk", 0);
        mesaj(p, "Zihin enerjin t\u00fckendi! Her \u015fey serbest kald\u0131.");
    }

    return tut.length > 0 || kalkan ? AYAR.dongu : 0;
}
```
