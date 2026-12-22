# spatial_interference.js — parazitAyari() (satır 1897)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun kendi "hafif mod"u: ekran efektlerini ve titremeyi kapatır (ışığa duyarlılık)
function parazitAyari(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = p.getStates();
        var yeni = Number(st.getNumber(P_MUAF)) === 1 ? 0 : 1;

        st.setNumber(P_MUAF, yeni);
        p.send(S + "b[Spatial Interference] " + S + "f" + (yeni === 1 ? "Ekran parazitleri senin için " + S + "ckapatıldı" + S + "f (sadece ses ve mesajlar kalır)." : "Ekran parazitleri tekrar " + S + "aaçıldı" + S + "f."));
    }
    catch (err)
    {
        hataBildir(c, "parazitAyari", err);
    }
}
```
