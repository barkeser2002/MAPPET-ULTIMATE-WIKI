# doom.js — cubukYedekle() (satır 2237)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hotbar'i yedekler (zaten yedek varsa, ornegin cokme sonrasi, eskisine dokunmaz)
function cubukYedekle(p)
{
    var st = p.getStates(), inv = p.getInventory();
    var eski = "";

    try { eski = String(st.getString("doom_hotbar") || ""); } catch (e0) { eski = ""; }

    if (eski) return;

    var liste = [];

    for (var s = 0; s < 9; s++)
    {
        var x = inv.getStack(s), metin = "";

        if (x && !x.isEmpty() && !esyaYet(x)) metin = String(x.serialize().stringify());

        liste.push(metin);
    }

    var idx = 0;

    try { idx = Number(p.getHotbarIndex()); } catch (e1) { idx = 0; }

    st.setString("doom_hotbar", JSON.stringify({ e: liste, i: idx }));

    for (var k = 0; k < 9; k++) inv.removeStack(k);
}
```
