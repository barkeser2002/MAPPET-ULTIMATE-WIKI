# doom.js — esyaYet() (satır 2211)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Esya doom yetenek esyasiysa id'sini, degilse "" dondurur
function esyaYet(st)
{
    try
    {
        if (!st || st.isEmpty()) return "";

        var d = st.getData();

        if (d && d.has("DoomYetenek")) return String(d.getString("DoomYetenek"));
        if (d && d.has("DoomCekirdek")) return "#cekirdek";
    }
    catch (err) {}

    return "";
}
```
