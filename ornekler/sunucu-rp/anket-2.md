# Örnek: Anket

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](anket.md) · [sonraki](anket-3.md)

## Kod (devam)

```javascript
// En çok hane basamaklı tam sayı; değilse 0
function sayi(s, hane)
{
    s = String(s || "");

    return /^\d+$/.test(s) && s.length <= hane ? parseInt(s, 10) : 0;
}

function oku(c)
{
    var ham = String(c.getServer().getStates().getString(KAYIT));

    return ham ? JSON.parse(ham) : null;
}

function yaz(c, a)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(a));
}

function yetkiliMi(p)
{
    if (p.getStates().getNumber("rp_yetkili") === 1) return true;

    p.send("§cBu komut için yetkin yok.");

    return false;
}

function baslat(c, p, dk, metin)
{
    if (!yetkiliMi(p)) return;
    if (oku(c)) { p.send("§cAçık bir anket var: §f!anket bitir"); return; }

    var parca = metin.split("|").map(function (s) { return s.trim(); }).filter(function (s) { return s !== ""; });

    if (dk < 1 || dk > 1440 || parca.length < 3 || parca.length > EN_COK_SECENEK + 1)
    {
        p.send("§7Kullanım: §f!anket ac 5 Hangi harita? | Orman | Çöl");
        p.send("§7Süre 1-1440 dakika, seçenek sayısı 2-" + EN_COK_SECENEK + ".");
        return;
    }

    var a = { soru: parca[0], secenek: parca.slice(1), oy: {}, bitis: Date.now() + dk * 60000 }, hepsi = c.getServer().getAllPlayers();

    yaz(c, a);

    for (var i = 0; i < hepsi.size(); i++) goster(c, hepsi.get(i), a);
}

function bitir(c, p)
{
    if (!yetkiliMi(p)) return;

    var a = oku(c);

    if (a) sonuc(c, a);
    else p.send("§7Açık anket yok.");
}
```
