# ResettingEllemeyinBozulur.js — gecmisiTemizle() (satır 111)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecmisiTemizle(st)
{
    var n = sayi(st, "mh_n");

    for (var i = 0; i < n; i++)
    {
        st.reset("mh_" + i);
    }

    st.reset("mh_n");
    st.reset("mh_son");
    st.reset("mh_geri");
    st.reset("mh_ax");
    st.reset("mh_ay");
    st.reset("mh_az");
    st.reset("mh_ab");
}
```
