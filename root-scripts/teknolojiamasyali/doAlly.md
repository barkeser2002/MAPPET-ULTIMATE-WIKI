# teknolojiamasyali.js — doAlly() (satır 1187)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doAlly(c, s, st, name)
{
    if (name === null || name === undefined || String(name) === "") return "Bir oyuncu adı yaz.";

    refreshPlayers(c);

    var t = String(name).toLowerCase();
    var found = null;

    for (var n in PL) if (n.toLowerCase().indexOf(t) === 0) { found = n; break; }

    if (found === null) return "Oyuncu bulunamadı.";
    if (found === s.getName()) return "Zaten komutansın.";

    if (st.allies[found]) { delete st.allies[found]; return found + " artık dost değil."; }

    st.allies[found] = true;

    return found + " dost olarak işaretlendi.";
}
```
