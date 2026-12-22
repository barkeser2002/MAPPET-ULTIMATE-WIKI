# eldrixkorku.js — kilitKaldir() (satır 1610)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sadece bizim uyguladığımız kilitleri kaldırır
function kilitKaldir(h)
{
    try
    {
        var st = h.getStates();

        if (Number(st.getNumber(K_DONMA)) !== 1) return;

        h.unlockPosition();
        h.unlockRotation();
        st.setNumber(K_DONMA, 0);
    }
    catch (err) {}
}
```
