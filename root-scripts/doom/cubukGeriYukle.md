# doom.js — cubukGeriYukle() (satır 2283)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yedegi geri koyar; yuva doluysa esya envantere verilir (yer yoksa ayaga duser)
function cubukGeriYukle(p)
{
    var st = p.getStates(), inv = p.getInventory(), ham = "";

    try { ham = String(st.getString("doom_hotbar") || ""); } catch (e0) { ham = ""; }

    cubukTemizle(p);

    if (!ham) return false;

    var yedek = null;

    try { yedek = JSON.parse(ham); } catch (e1) { yedek = null; }

    if (yedek && yedek.e)
    {
        for (var s = 0; s < 9 && s < yedek.e.length; s++)
        {
            if (!yedek.e[s]) continue;

            var x = null;

            try { x = mappet.createItemNBT(yedek.e[s]); } catch (e2) { x = null; }

            if (!x || x.isEmpty()) continue;

            var simdiki = inv.getStack(s);

            if (!simdiki || simdiki.isEmpty()) inv.setStack(s, x);
            else p.giveItem(x, false, true);
        }

        try { p.setHotbarIndex(sinirla(sayi(yedek.i, 0), 0, 8)); } catch (e3) {}
    }

    st.setString("doom_hotbar", "");

    return true;
}
```
