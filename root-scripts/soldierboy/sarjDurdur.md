# soldierboy.js — sarjDurdur() (satır 545)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sarjDurdur(c, p, st)
{
    st.setNumber("sb_sarj", 0);
    efektAl(p, "slowness");
    mesaj(p, "\u015earj durduruldu: %" + Math.floor(num(st, "sb_rad", 0)));
}
```
