# teknolojiamasyali.js — doHackCancel() (satır 457)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doHackCancel(st)
{
    if (!st.hack) return "Aktif erişim yok.";

    st.hack = null;

    return "Erişim iptal edildi.";
}
```
