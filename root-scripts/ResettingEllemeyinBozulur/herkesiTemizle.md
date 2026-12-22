# ResettingEllemeyinBozulur.js — herkesiTemizle() (satır 130)

[← ResettingEllemeyinBozulur.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yeni dönem başlat: online herkes anında, offline olanlar girince temizlenir
function herkesiTemizle(c)
{
    var gs = c.getServer().getStates();

    gs.setNumber(K_EPOCH, sayi(gs, K_EPOCH) + 1);
    gs.setNumber(K_SILME, Date.now());

    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.length; i++)
    {
        try
        {
            var st = liste[i].getStates();

            gecmisiTemizle(st);
            st.setNumber("mh_ep", sayi(gs, K_EPOCH));
        }
        catch (e) {}
    }
}
```
