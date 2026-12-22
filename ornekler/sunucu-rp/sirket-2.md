# Örnek: Oyuncu şirketi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](sirket.md) · [sonraki](sirket-3.md)

## Kod (devam)

```javascript
function oku(c, id)
{
    var ham = id ? String(c.getServer().getStates().getString(KAYIT + id)) : "";

    try { return ham ? JSON.parse(ham) : null; }
    catch (e) { return null; }
}

function yaz(c, s)
{
    c.getServer().getStates().setString(KAYIT + s.id, JSON.stringify(s));
}

// Oyuncunun şirketi; atılmışsa ya da şirket kapandıysa kendi kaydını temizler
function sirketi(c, p)
{
    var st = p.getStates(), s = oku(c, String(st.getString("rp_sirket")));

    if (s && s.uyeler.hasOwnProperty(String(p.getUniqueId()))) return s;
    if (st.has("rp_sirket")) st.reset("rp_sirket");

    return null;
}

function sahipMi(s, p)
{
    return s.sahip === String(p.getUniqueId());
}

function tutarOku(s)
{
    return /^\d{1,9}$/.test(String(s || "")) ? parseInt(s, 10) : 0;
}

function duyur(c, s, metin)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        if (s.uyeler.hasOwnProperty(String(hepsi.get(i).getUniqueId()))) hepsi.get(i).send("§6[" + s.ad + "] §f" + metin);
    }
}
```
