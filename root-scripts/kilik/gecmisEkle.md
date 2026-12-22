# kilik.js — gecmisEkle() (satır 51)

[← kilik.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecmisEkle(st, metin)
{
    var n = sayi(st, "mh_n");

    if (n >= MAKS_GECMIS)
    {
        for (var i = 0; i < n - 1; i++)
        {
            st.setString("mh_" + i, st.getString("mh_" + (i + 1)));
        }

        st.reset("mh_" + (n - 1));
        n = n - 1;
    }

    st.setString("mh_" + n, metin);
    st.setNumber("mh_n", n + 1);
    st.setString("mh_son", metin);
}
```
