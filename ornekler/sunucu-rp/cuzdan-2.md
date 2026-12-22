# Örnek: Cüzdan ve para gönderme

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](cuzdan.md) · [sonraki](cuzdan-3.md)

## Kod (devam)

```javascript
// Mesaj bu komutsa sohbetten siler ve parçalarını döndürür, değilse null
function komutOku(c, ad)
{
    var m = String(c.getValue("message") || "").trim();

    if (m.toLowerCase() !== ad && m.toLowerCase().indexOf(ad + " ") !== 0) return null;

    c.cancel();

    return m.split(/\s+/).slice(1);
}

function oku(p)
{
    return Math.floor(p.getStates().getNumber(PARA));
}

function yaz(p, n)
{
    p.getStates().setNumber(PARA, Math.max(0, Math.floor(n)));
}

function yazi(n)
{
    return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + BIRIM;
}

// "250" -> 250; eksi, ondalık, harf ve çok uzun sayı -> 0
function tutarOku(s)
{
    return /^\d{1,9}$/.test(String(s || "")) ? parseInt(s, 10) : 0;
}

function yetkiliMi(p)
{
    return p.getStates().getNumber("rp_yetkili") === 1;
}

function gonder(c, p, ad, s)
{
    var tutar = tutarOku(s);

    if (!ad || tutar < 1) { p.send("§7Kullanım: §f!para gonder <oyuncu> <tutar>"); return; }
    if (tutar > EN_COK_GONDER) { p.send("§cTek seferde en çok " + yazi(EN_COK_GONDER) + " gönderebilirsin."); return; }

    var hedef = c.getServer().getPlayer(ad);

    if (!hedef) { p.send("§cOyuncu çevrimdışı: " + ad); return; }
    if (hedef.isSame(p)) { p.send("§cKendine para gönderemezsin."); return; }
    if (oku(p) < tutar) { p.send("§cYetersiz bakiye. Cüzdanın: " + yazi(oku(p))); return; }

    yaz(p, oku(p) - tutar);
    yaz(hedef, oku(hedef) + tutar);

    p.send("§7" + hedef.getName() + " adlı oyuncuya §a" + yazi(tutar) + " §7gönderdin.");
    hedef.send("§7" + p.getName() + " sana §a" + yazi(tutar) + " §7gönderdi.");
}
```
