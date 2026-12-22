# teknolojiamasyali.js — hackText() (satır 1338)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function hackText(st)
{
    if (!st.hack) return "Aktif erişim yok.";

    return "Hedef: " + foundLabel(st.hack.item, 0) + "  -  %" + Math.round(st.hack.t / st.hack.dur * 100);
}
```
